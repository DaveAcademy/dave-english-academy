// resilience.test.mjs — unit checks for the bounded-retry semantics used by
// useAcademyData.loadCore (per-query retry, partial-success preservation)
// and PdfViewer (download timeout/retry with permanent-failure short-circuit).
// Run: node tests/resilience.test.mjs
import { withRetry, defaultShouldRetry } from '../src/lib/retry.js';

let failures = 0;
function assert(cond, msg) {
  if (!cond) { console.error(`FAIL ${msg}`); failures++; }
  else console.log(`ok   ${msg}`);
}

const tick = () => new Promise((r) => setTimeout(r, 0));

// 1. One transient failure followed by success resolves on attempt 2.
{
  let calls = 0;
  const result = await withRetry(async () => {
    calls += 1;
    if (calls === 1) throw new Error('network blip');
    return 'data';
  }, { attempts: 3, baseDelayMs: 1 });
  assert(result === 'data' && calls === 2, `transient failure then success (calls=${calls})`);
}

// 2. Persistent failure rejects after exactly `attempts` tries.
{
  let calls = 0;
  let rejected = false;
  await withRetry(async () => {
    calls += 1;
    throw new Error('still down');
  }, { attempts: 3, baseDelayMs: 1 }).catch(() => { rejected = true; });
  assert(rejected && calls === 3, `persistent failure exhausts attempts (calls=${calls})`);
}

// 3. Permanent failure (shouldRetry=false) rejects on the FIRST attempt.
{
  let calls = 0;
  let rejected = false;
  await withRetry(async () => {
    calls += 1;
    const e = new Error('forbidden');
    e.status = 403;
    throw e;
  }, { attempts: 3, baseDelayMs: 1, shouldRetry: () => false }).catch(() => { rejected = true; });
  assert(rejected && calls === 1, `permanent failure not retried (calls=${calls})`);
}

// 4. onRetry observes each scheduled retry (2 retries for 3 attempts).
{
  const seen = [];
  await withRetry(async () => { throw new Error('down'); }, {
    attempts: 3,
    baseDelayMs: 1,
    onRetry: (err, attempt) => seen.push(attempt),
  }).catch(() => {});
  assert(JSON.stringify(seen) === '[1,2]', `onRetry attempts observed (got ${JSON.stringify(seen)})`);
}

// 5. Default policy: 429/5xx retried, other 4xx not, plain errors retried,
//    cancellation code never retried.
assert(defaultShouldRetry({ status: 429 }) === true, '429 retried');
assert(defaultShouldRetry({ status: 503 }) === true, '503 retried');
assert(defaultShouldRetry({ status: 403 }) === false, '403 not retried');
assert(defaultShouldRetry({ status: 404 }) === false, '404 not retried');
assert(defaultShouldRetry(new Error('network')) === true, 'plain network error retried');
assert(defaultShouldRetry({ code: 'cancelled' }) === false, 'cancellation not retried');

// 6. Partial-success preservation semantics: mixed batch keeps successes and
//    reports exactly the failed keys (mirrors runCoreQueries' contract).
{
  const keys = ['students', 'lessons', 'attendance'];
  const attempted = {};
  const settled = await Promise.all(keys.map(async (key) => {
    try {
      const value = await withRetry(async () => {
        attempted[key] = (attempted[key] || 0) + 1;
        if (key === 'attendance') throw new Error('dropped');
        return `${key}-data`;
      }, { attempts: 2, baseDelayMs: 1 });
      return { key, ok: true, value };
    } catch {
      return { key, ok: false };
    }
  }));
  const failed = settled.filter((r) => !r.ok).map((r) => r.key);
  const okValues = settled.filter((r) => r.ok).map((r) => r.value);
  assert(JSON.stringify(failed) === '["attendance"]', `failed keys reported exactly (got ${JSON.stringify(failed)})`);
  assert(okValues.includes('students-data') && okValues.includes('lessons-data'), 'successful results preserved');
  assert(attempted.attendance === 2, `failed query retried (attendance attempts=${attempted.attendance})`);
}

// 7. Cancellation during backoff/attempt stops retrying (PdfViewer unmount).
{
  let calls = 0;
  let cancelled = false;
  const rejected = await withRetry(async () => {
    calls += 1;
    const e = new Error('aborted');
    e.code = 'pdf_timeout';
    if (calls === 1) { cancelled = true; } // unmount happens before retry #2
    throw e;
  }, {
    attempts: 3,
    baseDelayMs: 1,
    shouldRetry: (err) => !cancelled && defaultShouldRetry(err),
  }).then(() => 'resolved').catch(() => 'rejected');
  assert(rejected === 'rejected' && calls === 1, `cancellation stops retries (calls=${calls}, ${rejected})`);
}

await tick();

if (failures > 0) { console.error(`\n${failures} failure(s)`); process.exit(1); }
console.log('\nAll resilience unit checks passed.');
