# Titvi

Titvi (टिटवी) — a messaging app: chats, groups, status, calls, reels and Titvi AI, in Marathi and English.

- Android app: built by GitHub Actions on every push to `main`; download `titvi.apk` from Releases.
- Data: Firebase project `titvi-54b53` (Firestore rules in `firestore.rules`).
- Titvi AI: works offline in basic mode; for full AI deploy the free Cloudflare worker from the `titvi-old` branch (`server/ai-worker.js`) and put its address in Settings → AI assistant → AI server address.
- The previous Titvi app is kept unchanged in the `titvi-old` branch.
- Ludo: `public/ludo.html`, a self-contained game (2–4 people or computer on one phone) opened from the Chats screen.
