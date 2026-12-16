# Titvi AI setup (free, optional)

Titvi works without any server: AI chat falls back to an **offline basic mode** (maths, time/date, GK quiz-bank answers, proverbs, app help).
For full AI (questions, photo understanding, translation, summaries, tone change, grammar fix, smart replies) deploy the free proxy:

1. Create a free Cloudflare account → Workers & Pages → Create Worker → paste `server/ai-worker.js` → Deploy.
2. Worker → Settings → Bindings → Add → **Workers AI**, variable name `AI`.
3. Copy the worker URL (https://xxxx.workers.dev) into `index.html` before the scripts:
   `<script>window.TITVI_AI_ENDPOINT="https://xxxx.workers.dev"</script>` and rebuild the APK.

Notes: Workers AI has a free daily allowance; Marathi quality of the open Llama model is decent but not perfect.
When the app is published as a claude.ai artifact, the built-in "sample" capability is used automatically instead.
Voice input uses the browser SpeechRecognition API (works in Chrome); in the Android APK add the Capacitor speech-recognition plugin.
