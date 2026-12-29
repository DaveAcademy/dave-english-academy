// retry.js
// Small bounded-retry helper shared by the core data loader
// (useAcademyData.loadCore) and the PDF viewer download, so transient
// failures - one dropped request on a lossy connection previously blanked
// the entire initial dataset or left the viewer spinning forever - are
// absorbed instead of surfacing as broken UI.

// Retries network-level failures, timeouts, and 429/5xx responses; does not
// retry permanent failures (4xx other than 429) or caller-requested
// cancellations. err.status is set by storageBridge's fetch helper; err.code
// is set by callers for cancellation/timeout markers.
export function defaultShouldRetry(err) {
  if (err?.code === 'cancelled') return false;
  if (typeof err?.status === 'number') return err.status === 429 || err.status >= 500;
  return true;
}

// Runs fn() up to `attempts` times (default 3 = initial + 2 retries). Waits
// baseDelayMs * attempt between attempts (linear backoff). onRetry(err,
// attempt) observes each scheduled retry. Rejects with the last error.
export async function withRetry(fn, { attempts = 3, baseDelayMs = 400, shouldRetry = defaultShouldRetry, onRetry } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      lastError = err;
      if (attempt >= attempts || !shouldRetry(err)) break;
      if (onRetry) onRetry(err, attempt);
      await new Promise((resolve) => setTimeout(resolve, baseDelayMs * attempt));
    }
  }
  throw lastError;
}
