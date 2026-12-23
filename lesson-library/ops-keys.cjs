// ops-keys.cjs — shared credential resolver for operations scripts.
//
// STAGING (houmgtsywbxtgsccrkpi): the new-format `sb_secret_` key is the
// EXCLUSIVE credential, read from a gitignored local file so the legacy
// service_role key is never touched:
//
//   lesson-library/staging-api-keys.local.json
//   { "secretKey": "sb_secret_...", "publishableKey": "sb_publishable_..." }
//
// The file is created by the owner from Dashboard → Settings → API Keys
// (secret keys are not re-extractable via the Management API — the API
// returns them masked). A missing/placeholder file throws an actionable error.
//
// OTHER REFS (e.g. production `usqzcsoolkbuxyiiawmx`): unchanged legacy
// `service_role` resolution via the Management API — production API-key
// deactivation is a separate, future migration.
//
// No key values are ever printed by this module.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');

const STAGE_REF = 'houmgtsywbxtgsccrkpi';
const STAGE_FILE = path.join(__dirname, 'staging-api-keys.local.json');

function managementToken() {
  return fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
}

function legacyServiceKey(ref) {
  // Production-scoped fallback: legacy service_role JWT via Management API.
  // (Used only for refs that have not migrated to new API keys.)
  return new Promise((resolve, reject) => {
    https.get(`https://api.supabase.com/v1/projects/${ref}/api-keys`, { headers: { Authorization: `Bearer ${managementToken()}` } }, r => {
      let s = ''; r.on('data', d => s += d);
      r.on('end', () => {
        try {
          const keys = JSON.parse(s);
          const key = keys.find(k => k.name === 'service_role' && k.type === 'legacy') || keys.find(k => k.name === 'service_role');
          if (!key) return reject(new Error(`no service_role key found for ${ref}`));
          resolve(key.api_key);
        } catch (e) { reject(new Error('api-keys parse: ' + s.slice(0, 150))); }
      });
    }).on('error', reject);
  });
}

/**
 * Resolve the service-level key for a project ref.
 * @returns {Promise<{key: string, source: 'staging-secret-file'|'legacy-management-api'}>}
 */
async function resolveServiceKey(ref) {
  if (ref === STAGE_REF) {
    if (!fs.existsSync(STAGE_FILE)) {
      throw new Error(
        `STAGING SECRET KEY MISSING — create ${STAGE_FILE} with the contents:\n` +
        `  { "secretKey": "sb_secret_...", "publishableKey": "sb_publishable_..." }\n` +
        `Copy both values from Supabase Dashboard → houmgtsywbxtgsccrkpi → Settings → API Keys\n` +
        `(secret keys cannot be retrieved via the Management API). The file is gitignored.`
      );
    }
    const parsed = JSON.parse(fs.readFileSync(STAGE_FILE, 'utf8').replace(/^\uFEFF/, ''));
    const secretKey = (parsed.secretKey || '').trim();
    if (!secretKey.startsWith('sb_secret_')) {
      throw new Error(
        `${STAGE_FILE} has no valid "secretKey" (must start with sb_secret_). ` +
        `Copy it from Dashboard → houmgtsywbxtgsccrkpi → Settings → API Keys.`
      );
    }
    return { key: secretKey, source: 'staging-secret-file' };
  }
  return { key: await legacyServiceKey(ref), source: 'legacy-management-api' };
}

/** Publishable key for a ref: staging → local file; other refs → Management API (legacy anon). */
async function resolvePublishableKey(ref) {
  if (ref === STAGE_REF) {
    if (!fs.existsSync(STAGE_FILE)) throw new Error(resolveServiceKey(STAGE_REF).catch(() => '').message || 'staging key file missing');
    const parsed = JSON.parse(fs.readFileSync(STAGE_FILE, 'utf8').replace(/^\uFEFF/, ''));
    const publishableKey = (parsed.publishableKey || '').trim();
    if (!publishableKey.startsWith('sb_publishable_')) {
      throw new Error(`${STAGE_FILE} has no valid "publishableKey" (must start with sb_publishable_).`);
    }
    return publishableKey;
  }
  return new Promise((resolve, reject) => {
    https.get(`https://api.supabase.com/v1/projects/${ref}/api-keys`, { headers: { Authorization: `Bearer ${managementToken()}` } }, r => {
      let s = ''; r.on('data', d => s += d);
      r.on('end', () => {
        try {
          const keys = JSON.parse(s);
          const key = keys.find(k => k.name === 'anon');
          if (!key) return reject(new Error(`no anon key found for ${ref}`));
          resolve(key.api_key);
        } catch (e) { reject(new Error('api-keys parse: ' + s.slice(0, 150))); }
      });
    }).on('error', reject);
  });
}

module.exports = { resolveServiceKey, resolvePublishableKey, STAGE_REF, STAGE_FILE };
