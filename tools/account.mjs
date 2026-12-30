// Cloudflare खातं आणि workers.dev पत्ता शोधतो (नसेल तर बनवतो). किल्ली कधीच छापत नाही.
import { appendFileSync } from 'node:fs';
const API = process.env.CF_API || 'https://api.cloudflare.com/client/v4', T = (process.env.CLOUDFLARE_API_TOKEN || '').trim();
const die = (m) => { console.log('::error::' + m); process.exit(1); };
if (!T) die('CLOUDFLARE_API_TOKEN is missing in GitHub Secrets');
const cf = async (p, o = {}) => { const r = await fetch(API + p, { ...o, headers: { Authorization: 'Bearer ' + T, 'content-type': 'application/json' } }); const j = await r.json().catch(() => ({})); return { ok: r.ok && j.success !== false, status: r.status, r: j.result, e: (j.errors || []).map((x) => x.code + ' ' + x.message).join('; ') }; };
const a = await cf('/accounts?per_page=5'); if (!a.ok) die(`Cloudflare did not accept the token (${a.status}): ${a.e}`);
if (!a.r.length) die('The token cannot see any Cloudflare account (needs Account Settings: Read)');
const id = a.r[0].id; console.log('::add-mask::' + id); if (a.r.length > 1) console.log('More than one account; using the first');
let s = await cf(`/accounts/${id}/workers/subdomain`), sub = s.ok && s.r && s.r.subdomain;
for (const n of sub ? [] : ['titvi', 'titvi-app', 'titvi-official', 'titvi-' + Math.random().toString(36).slice(2, 7)]) { const x = await cf(`/accounts/${id}/workers/subdomain`, { method: 'PUT', body: JSON.stringify({ subdomain: n }) }); console.log('workers.dev name', n, x.ok ? 'taken for us' : x.status + ' ' + x.e); if (x.ok) { sub = (x.r && x.r.subdomain) || n; break; } }
if (!sub) die('No workers.dev address yet. Open Workers & Pages once in the Cloudflare dashboard');
if (process.env.GITHUB_ENV) appendFileSync(process.env.GITHUB_ENV, `CLOUDFLARE_ACCOUNT_ID=${id}\nTITVI_AI_URL=https://titvi-ai.${sub}.workers.dev\n`);
console.log(`address: https://titvi-ai.${sub}.workers.dev`);
