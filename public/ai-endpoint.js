/* Titvi AI server address. After deploying the Cloudflare worker (see README-ai.md),
   put its address between the quotes, e.g. window.TITVI_AI_ENDPOINT="https://titvi-ai.yourname.workers.dev"; */
window.TITVI_AI_ENDPOINT="";

/* Titvi Premium (Google Play subscriptions). Fill this in after you deploy server/premium-worker.js (see README-premium.md).
   Until "endpoint" is set, nobody can become Premium: purchases are verified on that server only. */
/* Premium is switched off for now: set enabled:true when Play Store subscriptions and the verification server are ready. */
window.TITVI_PREMIUM={enabled:false,endpoint:"",package:"com.titvi.app",monthly:{product:"titvi_premium",plan:"monthly"},yearly:{product:"titvi_premium",plan:"yearly"}};
window.TITVI_SITE="https://sadgirpavan.github.io/titvi/";
