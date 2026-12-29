// Staging concurrency tests for Holiday Billing Adjustment (houmgtsywbxtgsccrkpi only).
// Assumes clean baseline: 0 batches/versions for the fixture students.
const { createClient } = require('@supabase/supabase-js');
const URL = 'https://houmgtsywbxtgsccrkpi.supabase.co';
const KEY = 'sb_publishable_E7KiprkCWmGmQNYUhb6hSQ_gnGqRLhl';
const admin = createClient(URL, KEY, { auth: { persistSession: false } });

const STD = 2, ADV = 3;
let pass = 0, fail = 0;
function check(name, cond, detail = '') {
  if (cond) { pass++; console.log(`PASS: ${name}${detail ? ' - ' + detail : ''}`); }
  else { fail++; console.log(`FAIL: ${name}${detail ? ' - ' + detail : ''}`); }
}
async function status(id) {
  const { data, error } = await admin.rpc('get_student_payment_status', { p_student_id: id });
  if (error) throw new Error(error.message);
  return data[0];
}
async function versions(id) {
  const { data, error } = await admin.rpc('get_student_billing_schedule_versions', { p_student_id: id });
  if (error) throw new Error(error.message);
  return data;
}
async function batches() {
  const { data, error } = await admin.rpc('get_billing_adjustment_batches');
  if (error) throw new Error(error.message);
  return data;
}

async function run() {
  const a = await admin.auth.signInWithPassword({ email: 'phase4.admin@example.com', password: 'TestPassword123!' });
  if (a.error) throw new Error(a.error.message);

  console.log('--- Concurrency A: parallel identical create_billing_adjustment_batch ---');
  const argsA = {
    p_student_ids: [STD, ADV], p_holiday_start: '2026-12-20', p_holiday_end: '2026-12-29',
    p_adjustment_days: 10, p_reason: 'Concurrent same-key batch', p_idempotency_key: 'f1111111-1111-4111-8111-111111111111',
  };
  const [r1, r2] = await Promise.all([
    admin.rpc('create_billing_adjustment_batch', argsA),
    admin.rpc('create_billing_adjustment_batch', argsA),
  ]);
  const errs = [r1.error, r2.error].filter(Boolean);
  check('Parallel same-key requests: at most one error', errs.length <= 1, errs.map(e => `${e.code} ${e.message}`).join(' | ') || 'none');
  const ok = [r1, r2].filter(r => !r.error);
  check('Parallel same-key requests: at least one success', ok.length >= 1, `successes=${ok.length}`);
  const bAfter = await batches();
  check('Parallel same-key requests: exactly one batch persisted', bAfter.length === 1, `batches=${bAfter.length}`);
  check('Parallel same-key requests: two versions persisted (one per student)', (await versions(STD)).length === 1 && (await versions(ADV)).length === 1,
    `std=${(await versions(STD)).length} adv=${(await versions(ADV)).length}`);
  if (ok.length === 2) {
    const ids = ok.map(r => r.data[0].batch_id);
    check('Parallel same-key requests: both return same batch id', ids[0] === ids[1], JSON.stringify(ids));
  }

  console.log('\n--- Concurrency B: payment vs adjustment on same student ---');
  // Batch A already shifted STD next_due to 2027-01-20 (day 20).
  const payArgs = {
    p_student_id: STD, p_amount: 250000, p_transaction_type: 'monthly', p_payment_method: 'cash',
    p_paid_at: '2027-01-20T10:00:00+05:00', p_idempotency_key: 'f2222222-2222-4222-8222-222222222222',
  };
  const batchBArgs = {
    p_student_ids: [STD], p_holiday_start: '2027-02-01', p_holiday_end: '2027-02-02',
    p_adjustment_days: 2, p_reason: 'Concurrent payment vs adjustment', p_idempotency_key: 'f3333333-3333-4333-8333-333333333333',
  };
  const [pRes, bRes] = await Promise.all([
    admin.rpc('record_student_payment', payArgs),
    admin.rpc('create_billing_adjustment_batch', batchBArgs),
  ]);
  check('Payment succeeds under concurrency', !pRes.error, pRes.error ? pRes.error.message : JSON.stringify(pRes.data));
  check('Adjustment succeeds under concurrency', !bRes.error, bRes.error ? bRes.error.message : JSON.stringify(bRes.data));
  if (!pRes.error && !bRes.error) {
    const st = await status(STD);
    const v = (await versions(STD)).sort((x, y) => y.version - x.version);
    const latest = v[0];
    const consumedVersions = v.filter(x => x.status === 'consumed' && !!x.consumed_at);
    // Either ordering is valid:
    //  payment first  -> v1 consumed (ptd 2027-01-20), then v2 active (first due 2027-02-22)
    //  adjustment first -> v1 superseded, v2 active+consumed together (ptd 2027-01-22)
    let consistent = false;
    if (latest && latest.status === 'consumed') {
      consistent = st.paid_through_date === latest.new_first_due_date;
    } else if (latest && latest.status === 'active' && consumedVersions.length === 1) {
      consistent = st.paid_through_date === consumedVersions[0].new_first_due_date && st.paid_through_date < latest.new_first_due_date;
    }
    check('Concurrent outcome: payment and schedule are consistent (serialized either order)', consistent,
      `ptd=${st.paid_through_date} versions=${JSON.stringify(v.map(x => [x.version, x.status, x.new_first_due_date, x.new_recurring_day]))}`);
    check('Concurrent outcome: exactly one consumed version', consumedVersions.length === 1, `consumed=${consumedVersions.length}`);
    check('Concurrent outcome: next_due follows shifted recurring day', st.next_due_date === '2027-02-22',
      `next_due=${st.next_due_date} latest_day=${latest && latest.new_recurring_day}`);
  }

  console.log(`\n=== CONCURRENCY SUMMARY: ${pass} passed, ${fail} failed ===`);
  if (fail > 0) process.exitCode = 1;
}
run().catch(e => { console.error('TOP-LEVEL ERROR:', e.message); process.exitCode = 1; });
