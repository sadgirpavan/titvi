// GitHub Secrets मधल्या किल्ल्या Cloudflare च्या गुप्त जागेत ठेवतो. मूल्यं छापत नाही.
import { spawnSync } from 'node:child_process';
const o = {}; for (const k of ['GEMINI_API_KEY', 'ANTHROPIC_API_KEY', 'OPENAI_API_KEY']) { const v = (process.env[k] || '').trim(); if (v.length > 20) o[k] = v; console.log(k, v.length > 20 ? 'found' : 'not set'); }
if (!Object.keys(o).length) { console.log('::error::No AI key in GitHub Secrets. Add GEMINI_API_KEY'); process.exit(1); }
const r = spawnSync(process.env.WRANGLER || 'npx', process.env.WRANGLER ? [] : ['wrangler', 'secret', 'bulk'], { input: JSON.stringify(o), encoding: 'utf8' });
let t = (r.stdout || '') + (r.stderr || ''); for (const v of Object.values(o)) t = t.split(v).join('***'); console.log(t.trim()); process.exit(r.status || 0);
