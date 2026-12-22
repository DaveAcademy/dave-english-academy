import fs from 'fs';
import { execSync } from 'child_process';
import crypto from 'crypto';

const commitSha = process.env.BUILD_COMMIT_SHA || process.env.VERCEL_GIT_COMMIT_SHA || (() => { try { return execSync('git rev-parse HEAD', {encoding:'utf8'}).trim(); } catch { return 'unknown'; } })();
const vercelEnv = process.env.VERCEL_ENV || process.env.NODE_ENV || 'local';
const envClass = vercelEnv === 'production' ? 'production' : vercelEnv === 'preview' ? 'staging-preview' : vercelEnv === 'development' ? 'development' : 'local';
const deploymentId = process.env.VERCEL_DEPLOYMENT_ID || process.env.VERCEL_URL || '';
const builtAt = new Date().toISOString();
const buildId = crypto.createHash('sha256').update([commitSha,builtAt,deploymentId,Math.random().toString(36)].join('|')).digest('hex').slice(0,16);

const info = { commitSha, buildId, builtAt, envClass, deploymentId: deploymentId ? '(set)' : '' };
// Do not include secrets. deploymentId presence only.
fs.mkdirSync('public', {recursive:true});
fs.writeFileSync('public/build-info.json', JSON.stringify(info, null, 2));
// Also write a JS-consumable module
fs.mkdirSync('src/generated', {recursive:true});
fs.writeFileSync('src/generated/buildInfo.js', `export const BUILD_INFO = ${JSON.stringify(info)};\n`);
console.log('build-info', info.buildId, info.commitSha.slice(0,8), info.envClass);
