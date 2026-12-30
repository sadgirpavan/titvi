const u = process.env.TITVI_AI_URL; let t = '';
for (let i = 0; i < 24; i++) { try { const r = await fetch(u + '/'); t = r.status + ' ' + (await r.text()).slice(0, 200); if (r.ok && t.includes('"gemini":true')) { console.log(u, t); const x = await fetch(u + '/ask', { method: 'POST', body: '{}' }); console.log('without login:', x.status); process.exit(x.status === 401 ? 0 : 1); } } catch (e) { t = String(e.message); } await new Promise((r) => setTimeout(r, 7000)); }
console.log('::error::' + u + ' is not answering: ' + t); process.exit(1);
