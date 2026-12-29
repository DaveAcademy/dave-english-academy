// Authenticated staging tests for Holiday Billing Adjustment (Option B).
// Staging project only: houmgtsywbxtgsccrkpi. Never run against production.
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://houmgtsywbxtgsccrkpi.supabase.co';
const SUPABASE_KEY = 'sb_publishable_E7KiprkCWmGmQNYUhb6hSQ_gnGqRLhl';

const admin = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
const anon = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });

const STD = 2;      // baseline ptd 2026-12-10, deadline 10, fee 250000
const ADV = 3;      // baseline ptd 2027-02-10, deadline 10
const OVD = 10;     // baseline ptd 2026-11-10 -> overdue
const IND = 11;     // independent, no level, no paid_through -> overdue
const OTHER = 12;   // unaffected student
const JA_DURING = 212; // join_date 2026-12-01
const JA_DURING2 = 215; // join_date 2026-12-03
const JA_AFTER = 216; // join_date 2026-12-13
const INACTIVE = 990001; // synthetic staging fixture, cleaned up separately

const KEY_BATCH1 = 'a1111111-1111-4111-8111-111111111111';
const KEY_BATCH1_DIFF = 'a1111111-1111-4111-8111-111111111111';
const KEY_DUP = 'a2222222-2222-4222-8222-222222222222';
const KEY_BATCH2 = 'a3333333-3333-4333-8333-333333333333';
const KEY_BATCH3 = 'a4444444-4444-4444-8444-444444444444';
const KEY_PAY1 = 'b1111111-1111-4111-8111-111111111111';
const KEY_REV1 = 'c1111111-1111-4111-8111-111111111111';
const KEY_REV2 = 'c3333333-3333-4333-8333-333333333333';
const KEY_REV3 = 'c4444444-4444-4444-8444-444444444444';

let pass = 0;
let fail = 0;
const failures = [];
function check(name, cond, detail = '') {
  if (cond) { pass++; console.log(`PASS: ${name}${detail ? ' - ' + detail : ''}`); }
  else { fail++; failures.push(name + (detail ? ' - ' + detail : '')); console.log(`FAIL: ${name}${detail ? ' - ' + detail : ''}`); }
}
const val = (r) => (Array.isArray(r) ? r[0] : r);

async function rpc(client, fn, args) {
  return client.rpc(fn, args);
}

async function getStatus(id) {
  const { data, error } = await rpc(admin, 'get_student_payment_status', { p_student_id: id });
  if (error) throw new Error(`status(${id}): ${error.message}`);
  return data[0];
}

async function getVersions(id) {
  const { data, error } = await rpc(admin, 'get_student_billing_schedule_versions', { p_student_id: id });
  if (error) throw new Error(`versions(${id}): ${error.message}`);
  return data;
}

async function getBatches() {
  const { data, error } = await rpc(admin, 'get_billing_adjustment_batches');
  if (error) throw new Error(`batches: ${error.message}`);
  return data;
}

function byId(rows, id) { return rows.find(r => r.student_id === id); }

async function run() {
  const auth = await admin.auth.signInWithPassword({ email: 'phase4.admin@example.com', password: 'TestPassword123!' });
  if (auth.error) throw new Error('Admin sign-in failed: ' + auth.error.message);
  console.log('Signed in as admin:', auth.data.user.email);

  // --- 1. Baseline payment status ---
  console.log('\n--- Test 1: Baseline Payment Status ---');
  const stStd0 = await getStatus(STD);
  check('Baseline std status=paid', stStd0.status === 'paid', stStd0.status);
  check('Baseline std next_due=2027-01-10', stStd0.next_due_date === '2027-01-10', stStd0.next_due_date);
  check('Baseline std ptd=2026-12-10', stStd0.paid_through_date === '2026-12-10', stStd0.paid_through_date);
  const otherBefore = JSON.stringify(await getStatus(OTHER));
  const batchesBefore = await getBatches();
  check('No adjustment batches before tests', batchesBefore.length === 0, `count=${batchesBefore.length}`);

  // --- 2. Authorization: anonymous denied ---
  console.log('\n--- Test 2: Anonymous Access Denied ---');
  for (const [fn, args] of [
    ['preview_billing_adjustment', { p_student_ids: [STD], p_holiday_start: '2026-12-20', p_holiday_end: '2026-12-29', p_adjustment_days: 10 }],
    ['create_billing_adjustment_batch', { p_student_ids: [STD], p_holiday_start: '2026-12-20', p_holiday_end: '2026-12-29', p_adjustment_days: 10, p_reason: 'x', p_idempotency_key: KEY_BATCH1 }],
    ['get_billing_adjustment_batches', {}],
    ['get_student_billing_schedule_versions', { p_student_id: STD }],
    ['reverse_billing_adjustment_batch', { p_batch_id: 1, p_idempotency_key: KEY_REV1 }],
    ['record_student_payment', { p_student_id: STD, p_amount: 250000, p_transaction_type: 'monthly', p_payment_method: 'cash' }],
  ]) {
    const { error } = await rpc(anon, fn, args);
    check(`Anon denied: ${fn}`, !!error, error ? error.message : 'no error');
  }

  // --- 3. Preview eligibility & shape ---
  console.log('\n--- Test 3: Holiday Preview ---');
  const { data: prev, error: ePrev } = await rpc(admin, 'preview_billing_adjustment', {
    p_student_ids: [STD, ADV, OVD, IND],
    p_holiday_start: '2026-12-20', p_holiday_end: '2026-12-29', p_adjustment_days: 10,
  });
  if (ePrev) throw new Error('Preview error: ' + ePrev.message);
  const pStd = byId(prev, STD), pAdv = byId(prev, ADV), pOvd = byId(prev, OVD), pInd = byId(prev, IND);
  check('Preview rows include student_id', !!pStd && !!pAdv && !!pOvd && !!pInd, JSON.stringify(prev.map(r => r.student_id)));
  check('Preview std eligible', pStd.eligible === true, `eligible=${pStd.eligible}`);
  check('Preview std current Jan 10', pStd.current_next_due === '2027-01-10', pStd.current_next_due);
  check('Preview std proposed Jan 20', pStd.proposed_first_due === '2027-01-20', pStd.proposed_first_due);
  check('Preview std recurring day 20', pStd.proposed_recurring_day === 20, String(pStd.proposed_recurring_day));
  check('Preview std next_3', JSON.stringify(pStd.proposed_next_3) === JSON.stringify(['2027-02-20', '2027-03-20', '2027-04-20']), JSON.stringify(pStd.proposed_next_3));
  check('Preview adv eligible', pAdv.eligible === true, `eligible=${pAdv.eligible}`);
  check('Preview adv proposed Mar 20', pAdv.proposed_first_due === '2027-03-20', pAdv.proposed_first_due);
  check('Preview overdue excluded', pOvd.eligible === false, `eligible=${pOvd.eligible}`);
  check('Preview overdue reason', (pOvd.exclusion_reason || '').includes('overdue'), pOvd.exclusion_reason);
  check('Preview overdue no proposed date', pOvd.proposed_first_due === null, String(pOvd.proposed_first_due));
  check('Preview independent (unpaid -> overdue) excluded', pInd.eligible === false && (pInd.exclusion_reason || '').includes('overdue'), `eligible=${pInd.eligible} reason=${pInd.exclusion_reason}`);

  // Join-date exclusions (holiday 2026-11-30..2026-12-05; fixtures joined 12-01, 12-03, 12-13)
  const { data: prevJoin, error: eJoin } = await rpc(admin, 'preview_billing_adjustment', {
    p_student_ids: [JA_DURING, JA_DURING2, JA_AFTER],
    p_holiday_start: '2026-11-30', p_holiday_end: '2026-12-05', p_adjustment_days: 3,
  });
  if (eJoin) throw new Error('Preview join error: ' + eJoin.message);
  check('Preview joined during closure excluded', byId(prevJoin, JA_DURING).eligible === false && byId(prevJoin, JA_DURING).exclusion_reason === 'Joined during the holiday closure', byId(prevJoin, JA_DURING).exclusion_reason);
  check('Preview joined on closure end excluded', byId(prevJoin, JA_DURING2).exclusion_reason === 'Joined during the holiday closure', byId(prevJoin, JA_DURING2).exclusion_reason);
  check('Preview joined after closure excluded', byId(prevJoin, JA_AFTER).eligible === false && byId(prevJoin, JA_AFTER).exclusion_reason === 'Joined after the holiday closure', byId(prevJoin, JA_AFTER).exclusion_reason);

  // Inactive synthetic fixture
  const { data: prevInactive, error: eInactive } = await rpc(admin, 'preview_billing_adjustment', {
    p_student_ids: [INACTIVE], p_holiday_start: '2026-12-20', p_holiday_end: '2026-12-29', p_adjustment_days: 10,
  });
  if (eInactive) throw new Error('Preview inactive error: ' + eInactive.message);
  // The synthetic inactive fixture may have been cleaned from staging; either way it must never be eligible.
  check('Preview inactive student excluded', prevInactive[0].eligible === false && ['Student not active', 'Student not found'].includes(prevInactive[0].exclusion_reason), prevInactive[0].exclusion_reason);

  // --- 4. Confirm batch 1 ---
  console.log('\n--- Test 4: Create Batch 1 ---');
  const batch1Args = {
    p_student_ids: [STD, ADV, OVD, IND],
    p_holiday_start: '2026-12-20', p_holiday_end: '2026-12-29',
    p_adjustment_days: 10, p_reason: 'Holiday closure test', p_idempotency_key: KEY_BATCH1,
  };
  const { data: c1, error: eC1 } = await rpc(admin, 'create_billing_adjustment_batch', batch1Args);
  if (eC1) throw new Error('Create batch 1 error: ' + eC1.message);
  const cStd = byId(c1, STD), cAdv = byId(c1, ADV), cOvd = byId(c1, OVD), cInd = byId(c1, IND);
  const batchId = cStd && cStd.batch_id;
  check('Batch1 std applied', cStd.applied === true, `applied=${cStd.applied}`);
  check('Batch1 std current due Jan 10', cStd.current_next_due === '2027-01-10', cStd.current_next_due);
  check('Batch1 std new due Jan 20', cStd.new_first_due_date === '2027-01-20', cStd.new_first_due_date);
  check('Batch1 std recurring day 20', cStd.new_recurring_day === 20, String(cStd.new_recurring_day));
  check('Batch1 adv applied', cAdv.applied === true, `applied=${cAdv.applied}`);
  check('Batch1 adv current due Mar 10', cAdv.current_next_due === '2027-03-10', cAdv.current_next_due);
  check('Batch1 adv new due Mar 20', cAdv.new_first_due_date === '2027-03-20', cAdv.new_first_due_date);
  check('Batch1 same batch id for applied rows', cStd.batch_id === cAdv.batch_id && typeof batchId === 'number', String(batchId));
  check('Batch1 overdue not applied', cOvd.applied === false && (cOvd.exclusion_reason || '').includes('overdue'), `${cOvd.applied} ${cOvd.exclusion_reason}`);
  check('Batch1 overdue no new due', cOvd.new_first_due_date === null && cOvd.new_recurring_day === null, JSON.stringify(cOvd));
  check('Batch1 independent not applied', cInd.applied === false && (cInd.exclusion_reason || '').includes('overdue'), `${cInd.applied} ${cInd.exclusion_reason}`);

  const stStd1 = await getStatus(STD);
  check('After batch1 std next_due=2027-01-20', stStd1.next_due_date === '2027-01-20', stStd1.next_due_date);
  check('After batch1 std ptd unchanged (cash only)', stStd1.paid_through_date === '2026-12-10', stStd1.paid_through_date);
  check('After batch1 std status=paid', stStd1.status === 'paid', stStd1.status);
  const stAdv1 = await getStatus(ADV);
  check('After batch1 adv next_due=2027-03-20', stAdv1.next_due_date === '2027-03-20', stAdv1.next_due_date);
  check('After batch1 adv ptd unchanged', stAdv1.paid_through_date === '2027-02-10', stAdv1.paid_through_date);
  check('Unaffected student unchanged', JSON.stringify(await getStatus(OTHER)) === otherBefore);
  const vStd1 = await getVersions(STD);
  check('Batch1 std version active v1', vStd1.length === 1 && vStd1[0].version === 1 && vStd1[0].status === 'active' && vStd1[0].new_first_due_date === '2027-01-20' && vStd1[0].new_recurring_day === 20, JSON.stringify(vStd1));
  const vAdv1 = await getVersions(ADV);
  check('Batch1 adv version active v1', vAdv1.length === 1 && vAdv1[0].version === 1 && vAdv1[0].status === 'active' && vAdv1[0].new_first_due_date === '2027-03-20', JSON.stringify(vAdv1));
  const batches1 = await getBatches();
  const b1 = batches1.find(b => b.id === batchId);
  check('Batch1 audit row active with applied_count 2', !!b1 && b1.status === 'active' && b1.applied_count === 2, JSON.stringify(b1));

  // --- 5. Idempotent replay & payload mismatch ---
  console.log('\n--- Test 5: Batch Idempotency ---');
  const { data: c1r, error: eC1r } = await rpc(admin, 'create_billing_adjustment_batch', batch1Args);
  if (eC1r) console.log('Replay error:', eC1r.message);
  check('Batch1 replay succeeds', !eC1r, eC1r ? eC1r.message : 'ok');
  if (c1r) {
    const rStd = byId(c1r, STD), rAdv = byId(c1r, ADV);
    check('Replay std row matches original', !!rStd && rStd.applied === true && rStd.current_next_due === '2027-01-10' && rStd.new_first_due_date === '2027-01-20' && rStd.new_recurring_day === 20, JSON.stringify(rStd));
    check('Replay adv row matches original', !!rAdv && rAdv.applied === true && rAdv.current_next_due === '2027-03-10' && rAdv.new_first_due_date === '2027-03-20' && rAdv.new_recurring_day === 20, JSON.stringify(rAdv));
  }
  check('Replay creates no new batch', (await getBatches()).length === 1, `count=${(await getBatches()).length}`);
  check('Replay creates no new versions', (await getVersions(STD)).length === 1 && (await getVersions(ADV)).length === 1);
  const { error: eDiffPayload } = await rpc(admin, 'create_billing_adjustment_batch', { ...batch1Args, p_adjustment_days: 15, p_idempotency_key: KEY_BATCH1_DIFF });
  check('Same key different payload rejected (23505)', !!eDiffPayload && eDiffPayload.code === '23505', eDiffPayload ? `${eDiffPayload.code} ${eDiffPayload.message}` : 'no error');

  // --- 6. Duplicate overlap guard ---
  console.log('\n--- Test 6: Duplicate Compensation Guard ---');
  const { error: eDup } = await rpc(admin, 'create_billing_adjustment_batch', { ...batch1Args, p_idempotency_key: KEY_DUP });
  check('Overlapping active adjustment rejected (no eligible)', !!eDup && (eDup.message || '').includes('No eligible students'), eDup ? `${eDup.code} ${eDup.message}` : 'no error');
  check('Duplicate attempt creates no batch', (await getBatches()).length === 1, `count=${(await getBatches()).length}`);
  const { error: eInvalid } = await rpc(admin, 'create_billing_adjustment_batch', {
    p_student_ids: [JA_AFTER], p_holiday_start: '2026-12-10', p_holiday_end: '2026-12-12', p_adjustment_days: 3, p_reason: 'Joined after closure', p_idempotency_key: 'a5555555-5555-4555-8555-555555555555',
  });
  check('Joined-after-closure create rejected', !!eInvalid && (eInvalid.message || '').includes('No eligible students'), eInvalid ? eInvalid.message : 'no error');
  const { error: eInactiveCreate } = await rpc(admin, 'create_billing_adjustment_batch', {
    p_student_ids: [INACTIVE], p_holiday_start: '2026-12-20', p_holiday_end: '2026-12-29', p_adjustment_days: 10, p_reason: 'Inactive', p_idempotency_key: 'a6666666-6666-4666-8666-666666666666',
  });
  // The synthetic inactive fixture may have been cleaned from staging; a missing
  // student is still rejected and must never be adjusted.
  check('Inactive create rejected', !!eInactiveCreate && ((eInactiveCreate.message || '').includes('No eligible students') || (eInactiveCreate.message || '').includes('Student not found')), eInactiveCreate ? eInactiveCreate.message : 'no error');

  console.log('\n--- Test 7: Preview After Adjustment ---');
  const { data: prev2, error: ePrev2 } = await rpc(admin, 'preview_billing_adjustment', {
    p_student_ids: [STD, ADV], p_holiday_start: '2026-12-20', p_holiday_end: '2026-12-29', p_adjustment_days: 10,
  });
  if (ePrev2) throw new Error('Preview after batch error: ' + ePrev2.message);
  check('Preview after batch std current=2027-01-20 proposed=2027-01-30', byId(prev2, STD).current_next_due === '2027-01-20' && byId(prev2, STD).proposed_first_due === '2027-01-30' && byId(prev2, STD).proposed_recurring_day === 30, JSON.stringify(byId(prev2, STD)));
  check('Preview after batch adv current=2027-03-20 proposed=2027-03-30', byId(prev2, ADV).current_next_due === '2027-03-20' && byId(prev2, ADV).proposed_first_due === '2027-03-30' && byId(prev2, ADV).proposed_recurring_day === 30, JSON.stringify(byId(prev2, ADV)));

  // --- 8. Payment against adjusted schedule ---
  console.log('\n--- Test 8: Payment Against Adjusted Schedule ---');
  const pay1Args = {
    p_student_id: STD, p_amount: 250000, p_transaction_type: 'monthly', p_payment_method: 'cash',
    p_paid_at: '2027-01-20T10:00:00+05:00', p_idempotency_key: KEY_PAY1,
  };
  const { data: pay1, error: ePay1 } = await rpc(admin, 'record_student_payment', pay1Args);
  if (ePay1) console.log('Payment error:', ePay1.message);
  check('Payment against adjusted schedule succeeds', !ePay1 && val(pay1) === '2027-01-20', ePay1 ? ePay1.message : JSON.stringify(pay1));
  const stStd2 = await getStatus(STD);
  check('After payment std ptd=2027-01-20', stStd2.paid_through_date === '2027-01-20', stStd2.paid_through_date);
  check('After payment std next_due=2027-02-20', stStd2.next_due_date === '2027-02-20', stStd2.next_due_date);
  const vStd2 = await getVersions(STD);
  check('Payment consumes active version', vStd2[0].status === 'consumed' && !!vStd2[0].consumed_at, `status=${vStd2[0].status} consumed_at=${vStd2[0].consumed_at}`);

  console.log('\n--- Test 9: Payment Idempotency ---');
  const { data: pay1r, error: ePay1r } = await rpc(admin, 'record_student_payment', pay1Args);
  check('Payment retry same key succeeds', !ePay1r && val(pay1r) === '2027-01-20', ePay1r ? ePay1r.message : JSON.stringify(pay1r));
  const stStd3 = await getStatus(STD);
  check('Payment retry does not advance again', stStd3.paid_through_date === '2027-01-20' && stStd3.next_due_date === '2027-02-20', `${stStd3.paid_through_date} / ${stStd3.next_due_date}`);
  const { error: ePayDiff } = await rpc(admin, 'record_student_payment', { ...pay1Args, p_amount: 999999 });
  check('Payment same key different payload rejected (23505)', !!ePayDiff && ePayDiff.code === '23505', ePayDiff ? `${ePayDiff.code} ${ePayDiff.message}` : 'no error');

  // --- 10. Month-end clamping ---
  console.log('\n--- Test 10: Month-End Clamping ---');
  for (const [from, day, expected] of [['2027-01-31', 31, '2027-02-28'], ['2028-01-31', 31, '2028-02-29'], ['2027-02-28', 31, '2027-03-31'], ['2027-03-31', 31, '2027-04-30']]) {
    const { data: c, error } = await rpc(admin, 'next_billing_date', { p_from: from, p_billing_day: day });
    check(`next_billing_date(${from},${day})=${expected}`, !error && val(c) === expected, error ? error.message : String(val(c)));
  }

  // --- 11. Stacked batch + reversal before consumption restores prior version ---
  console.log('\n--- Test 11: Reversal Before Consumption (Stacked Batch) ---');
  const { data: c2, error: eC2 } = await rpc(admin, 'create_billing_adjustment_batch', {
    p_student_ids: [ADV], p_holiday_start: '2027-01-05', p_holiday_end: '2027-01-09',
    p_adjustment_days: 5, p_reason: 'Second stacked adjustment', p_idempotency_key: KEY_BATCH2,
  });
  if (eC2) throw new Error('Create batch 2 error: ' + eC2.message);
  const c2a = c2[0];
  const batchId2 = c2a.batch_id;
  check('Batch2 stacked applied from Mar 20 to Mar 25', c2a.applied === true && c2a.current_next_due === '2027-03-20' && c2a.new_first_due_date === '2027-03-25' && c2a.new_recurring_day === 25, JSON.stringify(c2a));
  const stAdv2 = await getStatus(ADV);
  check('After batch2 adv next_due=2027-03-25', stAdv2.next_due_date === '2027-03-25', stAdv2.next_due_date);
  const vAdv2 = await getVersions(ADV);
  check('Batch2 supersedes v1 and creates active v2', vAdv2.length === 2 && vAdv2.find(v => v.version === 1).status === 'superseded' && vAdv2.find(v => v.version === 2).status === 'active', JSON.stringify(vAdv2.map(v => [v.version, v.status])));

  const { data: rev2, error: eRev2 } = await rpc(admin, 'reverse_billing_adjustment_batch', { p_batch_id: batchId2, p_idempotency_key: KEY_REV2 });
  if (eRev2) console.log('Reverse batch2 error:', eRev2.message);
  check('Reverse batch2 succeeds', !eRev2 && rev2 && rev2[0] && rev2[0].reversed === true && rev2[0].reversed_count === 1 && rev2[0].blocked_count === 0, eRev2 ? eRev2.message : JSON.stringify(rev2));
  const stAdv3 = await getStatus(ADV);
  check('Reversal restores batch1 schedule (next_due=2027-03-20)', stAdv3.next_due_date === '2027-03-20', stAdv3.next_due_date);
  const vAdv3 = await getVersions(ADV);
  check('Reversal marks v2 reversed and restores v1 active', vAdv3.find(v => v.version === 2).status === 'reversed' && vAdv3.find(v => v.version === 1).status === 'active', JSON.stringify(vAdv3.map(v => [v.version, v.status])));
  const batches2 = await getBatches();
  check('Batch2 audit status reversed', batches2.find(b => b.id === batchId2).status === 'reversed', JSON.stringify(batches2.find(b => b.id === batchId2)));

  // --- 12. Re-apply same holiday after reversal (guard ignores reversed batches) ---
  console.log('\n--- Test 12: Re-Apply After Reversal ---');
  const { data: c3, error: eC3 } = await rpc(admin, 'create_billing_adjustment_batch', {
    p_student_ids: [ADV], p_holiday_start: '2027-01-05', p_holiday_end: '2027-01-09',
    p_adjustment_days: 5, p_reason: 'Re-apply after reversal', p_idempotency_key: KEY_BATCH3,
  });
  if (eC3) console.log('Create batch3 error:', eC3.message);
  check('Re-apply after reversal succeeds', !eC3 && c3 && c3[0] && c3[0].applied === true && c3[0].current_next_due === '2027-03-20' && c3[0].new_first_due_date === '2027-03-25', eC3 ? eC3.message : JSON.stringify(c3));
  const batchId3 = c3 && c3[0] && c3[0].batch_id;
  const { data: rev3, error: eRev3 } = await rpc(admin, 'reverse_billing_adjustment_batch', { p_batch_id: batchId3, p_idempotency_key: KEY_REV3 });
  check('Reverse batch3 succeeds', !eRev3 && rev3 && rev3[0] && rev3[0].reversed === true && rev3[0].reversed_count === 1, eRev3 ? eRev3.message : JSON.stringify(rev3));
  check('Adv schedule restored to Mar 20 after batch3 reversal', (await getStatus(ADV)).next_due_date === '2027-03-20', (await getStatus(ADV)).next_due_date);

  // --- 13. Reversal blocked after consumption ---
  console.log('\n--- Test 13: Reversal After Consumption Blocked ---');
  const { data: rev1, error: eRev1 } = await rpc(admin, 'reverse_billing_adjustment_batch', { p_batch_id: batchId, p_idempotency_key: KEY_REV1 });
  if (eRev1) console.log('Reverse batch1 error:', eRev1.message);
  check('Reverse consumed batch blocked', !eRev1 && rev1 && rev1[0] && rev1[0].reversed === false && rev1[0].blocked_count >= 1 && (rev1[0].block_reason || '').includes('consumed'), eRev1 ? eRev1.message : JSON.stringify(rev1));
  const stStd4 = await getStatus(STD);
  check('Consumed cadence still drives std (next_due=2027-02-20)', stStd4.next_due_date === '2027-02-20', stStd4.next_due_date);
  const batches3 = await getBatches();
  check('Batch1 still active after blocked reversal', batches3.find(b => b.id === batchId).status === 'active', (batches3.find(b => b.id === batchId) || {}).status);

  // --- 14. Optional non-admin role checks (teacher / student) ---
  const tEmail = process.env.QA_TEACHER_EMAIL, tPass = process.env.QA_TEACHER_PASSWORD;
  const sEmail = process.env.QA_STUDENT_EMAIL, sPass = process.env.QA_STUDENT_PASSWORD;
  if (tEmail && tPass) {
    console.log('\n--- Test 14a: Teacher Permissions ---');
    const teacher = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
    const tAuth = await teacher.auth.signInWithPassword({ email: tEmail, password: tPass });
    check('Teacher sign-in', !tAuth.error, tAuth.error ? tAuth.error.message : tAuth.data.user.email);
    if (!tAuth.error) {
      const { error: eTPrev } = await rpc(teacher, 'preview_billing_adjustment', { p_student_ids: [STD], p_holiday_start: '2026-12-20', p_holiday_end: '2026-12-29', p_adjustment_days: 10 });
      check('Teacher denied preview', !!eTPrev && (eTPrev.message || '').includes('Only administrators'), eTPrev ? eTPrev.message : 'no error');
      const { error: eTCreate } = await rpc(teacher, 'create_billing_adjustment_batch', { p_student_ids: [STD], p_holiday_start: '2026-12-20', p_holiday_end: '2026-12-29', p_adjustment_days: 10, p_reason: 'x', p_idempotency_key: 'd1111111-1111-4111-8111-111111111111' });
      check('Teacher denied create', !!eTCreate && (eTCreate.message || '').includes('Only administrators'), eTCreate ? eTCreate.message : 'no error');
      const { error: eTList } = await rpc(teacher, 'get_billing_adjustment_batches');
      check('Teacher denied batch list', !!eTList && (eTList.message || '').includes('Only administrators'), eTList ? eTList.message : 'no error');
      const { error: eTRev } = await rpc(teacher, 'reverse_billing_adjustment_batch', { p_batch_id: batchId, p_idempotency_key: 'd2222222-2222-4222-8222-222222222222' });
      check('Teacher denied reverse', !!eTRev && (eTRev.message || '').includes('Only administrators'), eTRev ? eTRev.message : 'no error');
      const { error: eTPay } = await rpc(teacher, 'record_student_payment', { p_student_id: STD, p_amount: 250000, p_transaction_type: 'monthly', p_payment_method: 'cash', p_idempotency_key: 'd3333333-3333-4333-8333-333333333333' });
      check('Teacher denied record payment', !!eTPay && (eTPay.message || '').includes('Only administrators'), eTPay ? eTPay.message : 'no error');
      const { error: eTSched } = await rpc(teacher, 'get_student_billing_schedule_versions', { p_student_id: STD });
      check('Teacher denied other student schedule', !!eTSched && (eTSched.message || '').includes('Unauthorized'), eTSched ? eTSched.message : 'no error');
      await teacher.auth.signOut();
    }
  } else { console.log('\nSKIP: teacher role tests (QA_TEACHER_EMAIL/PASSWORD not set)'); }

  if (sEmail && sPass) {
    console.log('\n--- Test 14b: Student Permissions ---');
    const student = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
    const sAuth = await student.auth.signInWithPassword({ email: sEmail, password: sPass });
    check('Student sign-in', !sAuth.error, sAuth.error ? sAuth.error.message : sAuth.data.user.email);
    if (!sAuth.error) {
      const { error: eSPrev } = await rpc(student, 'preview_billing_adjustment', { p_student_ids: [STD], p_holiday_start: '2026-12-20', p_holiday_end: '2026-12-29', p_adjustment_days: 10 });
      check('Student denied preview', !!eSPrev && (eSPrev.message || '').includes('Only administrators'), eSPrev ? eSPrev.message : 'no error');
      const { error: eSCreate } = await rpc(student, 'create_billing_adjustment_batch', { p_student_ids: [STD], p_holiday_start: '2026-12-20', p_holiday_end: '2026-12-29', p_adjustment_days: 10, p_reason: 'x', p_idempotency_key: 'e1111111-1111-4111-8111-111111111111' });
      check('Student denied create', !!eSCreate && (eSCreate.message || '').includes('Only administrators'), eSCreate ? eSCreate.message : 'no error');
      const { error: eSList } = await rpc(student, 'get_billing_adjustment_batches');
      check('Student denied batch list', !!eSList && (eSList.message || '').includes('Only administrators'), eSList ? eSList.message : 'no error');
      const { error: eSRev } = await rpc(student, 'reverse_billing_adjustment_batch', { p_batch_id: batchId, p_idempotency_key: 'e2222222-2222-4222-8222-222222222222' });
      check('Student denied reverse', !!eSRev && (eSRev.message || '').includes('Only administrators'), eSRev ? eSRev.message : 'no error');
      const { error: eSPay } = await rpc(student, 'record_student_payment', { p_student_id: STD, p_amount: 250000, p_transaction_type: 'monthly', p_payment_method: 'cash', p_idempotency_key: 'e3333333-3333-4333-8333-333333333333' });
      check('Student denied record payment', !!eSPay && (eSPay.message || '').includes('Only administrators'), eSPay ? eSPay.message : 'no error');
      const ownId = Number(process.env.QA_STUDENT_ID || 0);
      if (ownId) {
        const { data: ownVersions, error: eOwnV } = await rpc(student, 'get_student_billing_schedule_versions', { p_student_id: ownId });
        check('Student allowed own schedule versions', !eOwnV && Array.isArray(ownVersions), eOwnV ? eOwnV.message : `rows=${ownVersions && ownVersions.length}`);
        const { data: ownStatus, error: eOwnS } = await rpc(student, 'get_student_payment_status', { p_student_id: ownId });
        check('Student allowed own payment status', !eOwnS && ownStatus && ownStatus.length === 1, eOwnS ? eOwnS.message : 'ok');
        // If the authenticated student is the same row used for admin tests,
        // exercise denial against a different real student instead.
        const otherStudentId = ownId === STD ? ADV : STD;
        const { error: eOtherS } = await rpc(student, 'get_student_payment_status', { p_student_id: otherStudentId });
        check('Student denied other student payment status', !!eOtherS && (eOtherS.message || '').includes('Unauthorized'), eOtherS ? eOtherS.message : 'no error');
        const { error: eOtherV } = await rpc(student, 'get_student_billing_schedule_versions', { p_student_id: otherStudentId });
        check('Student denied other student schedule', !!eOtherV && (eOtherV.message || '').includes('Unauthorized'), eOtherV ? eOtherV.message : 'no error');
      }
      await student.auth.signOut();
    }
  } else { console.log('\nSKIP: student role tests (QA_STUDENT_EMAIL/PASSWORD not set)'); }

  console.log(`\n=== SUMMARY: ${pass} passed, ${fail} failed ===`);
  if (fail > 0) { console.log('FAILURES:\n' + failures.join('\n')); process.exitCode = 1; }
}

run().catch(e => { console.error('TOP-LEVEL ERROR:', e.message); process.exitCode = 1; });
