// सर्व्हरचा खरा कोड वापरून Gemini ला एक साधा प्रश्न विचारतो (लॉगिन आणि मर्यादा इथे नकली).
import { readFileSync, writeFileSync } from 'node:fs'; import crypto from 'node:crypto';
const src = readFileSync('src/index.js', 'utf8').replace("import { DurableObject } from 'cloudflare:workers';", 'class DurableObject {}'); writeFileSync('/tmp/titvi-check.mjs', src);
const W = (await import('/tmp/titvi-check.mjs')).default, kp = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 }), jwk = { ...kp.publicKey.export({ format: 'jwk' }), kid: 'k' }, real = fetch;
globalThis.fetch = (u, o) => (String(u).includes('jwk/securetoken') ? Promise.resolve(new Response(JSON.stringify({ keys: [jwk] }))) : real(u, o));
const b = (o) => Buffer.from(JSON.stringify(o)).toString('base64url'), n = Math.floor(Date.now() / 1000), hp = b({ alg: 'RS256', kid: 'k' }) + '.' + b({ aud: 'x', iss: 'https://securetoken.google.com/x', sub: 'check', iat: n, exp: n + 600, email_verified: true }), tok = hp + '.' + crypto.sign('RSA-SHA256', Buffer.from(hp), kp.privateKey).toString('base64url');
const env = { PROJECT: 'x', USER_GEMINI: '9', DAY_USD: '0', GEMINI_API_KEY: process.env.GEMINI_API_KEY || '', LIMIT: { idFromName: () => 1, get: () => ({ take: async () => ({ left: 1 }), settle: async () => {}, used: async () => ({}) }) } };
const r = await W.fetch(new Request('https://x/ask', { method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'content-type': 'application/json' }, body: JSON.stringify({ ai: 'gemini', ms: [{ me: 1, t: 'महाराष्ट्राची राजधानी कोणती? एका वाक्यात सांग.' }] }) }), env, { waitUntil() {} }), t = await r.text();
const l = t.split('\n\n').filter((x) => x.startsWith('data: ')).map((x) => JSON.parse(x.slice(6))), a = l.map((x) => x.t || '').join('');
if (!a) { console.log('::error::Gemini did not answer: ' + r.status + ' ' + t.slice(0, 200)); process.exit(1); } console.log('Gemini:', a, JSON.stringify(l[l.length - 1]));
