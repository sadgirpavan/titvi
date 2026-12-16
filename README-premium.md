# Titvi Premium: what is built and what you must set up

**Built in the app:** Premium page (plans, comparison, status, history, restore, manage/cancel link, terms), exclusive themes (Aurora, Sunset, Ocean), the Premium badge.
Premium turns on ONLY if the server wrote `entitlements/<uid>` after checking the purchase with Google Play. The app cannot write that document (see `firestore.rules`).

**Until you do the steps below, Premium stays OFF for everyone** (the purchase buttons say the server is not connected).

## 1. Google Play Console (needs the paid developer account and an uploaded app)
1. Monetize → Products → Subscriptions → create product id `titvi_premium` with two base plans: id `monthly` and id `yearly` (set your prices there; the app shows the price Google gives it).
2. Settings → License testing: add your Gmail so you can buy for free while testing.
3. Test only with the app installed from the Play Store (internal testing track).

## 2. Service account
Google Cloud Console (project of your Firebase) → IAM → Service accounts → create → key JSON. Give it role **Cloud Datastore User**.
Play Console → Users and permissions → invite the service account email with "View financial data" and "Manage orders and subscriptions". Enable the **Google Play Android Developer API** in Google Cloud.

## 3. Deploy the worker
Cloudflare → Workers → create → paste `server/premium-worker.js`. Add the variables listed at its top (secret `GOOGLE_SA_JSON`). Copy the worker address.

## 4. App settings
- In `public/ai-endpoint.js` set `endpoint` inside `window.TITVI_PREMIUM` to the worker address.
- Add the billing plugin: in `package.json` dependencies add `"@capgo/native-purchases": "^8.0.0"` (check the version npm accepts for Capacitor 8; if the build says it does not exist, use the version it suggests), then push. The build runs `cap sync` and includes it.
- Publish the new `firestore.rules`.

## Not tested yet
The plugin call and the worker were written from the plugin's and Google's documentation, but not run against real Google Play. Test with a license-tester account before charging anyone.
