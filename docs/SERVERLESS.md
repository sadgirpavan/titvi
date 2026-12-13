# Titvi: serverless messaging (सर्व्हरशिवाय मेसेजिंग)

Titvi has no server of its own. The app talks directly to Firebase:

| Need | Firebase product | Plan |
|---|---|---|
| Login | Authentication (Google / email) | Free (Spark) |
| Messages, groups, reels, communities, game rooms | Firestore + `firestore.rules` | Free quota, then pay-as-you-go |
| Hosting the web build | Hosting | Free |
| Push when the app is **closed** | Cloud Messaging (FCM) + one Cloud Function | Cloud Functions need the Blaze plan (a card; free tier is generous) |

## What works today without any server
* Real-time delivery while the app is open (Firestore listeners).
* Offline queue: text typed offline waits in `localStorage` and is sent on reconnect (`cloudmsg.js`). Firestore itself also caches reads offline.
* Notifications while the app is open in the background (browser `Notification` API; enable in Drawer → Cloud messaging).

## Push while the app is closed (needs Blaze)
1. Firebase console → Project settings → Cloud Messaging: note the Sender ID.
2. In the Android app add `@capacitor/push-notifications`, request permission, and save the FCM token to `userdata/{uid}/private/fcm` (already allowed by `firestore.rules`: owner only).
3. Deploy this Cloud Function (Node 20) in `functions/index.js`:
```js
const {onDocumentCreated}=require("firebase-functions/v2/firestore");
const admin=require("firebase-admin");admin.initializeApp();
exports.notify=onDocumentCreated("chats/{chat}/msgs/{id}",async e=>{
  const m=e.data.data();const db=admin.firestore();
  const chat=(await db.doc("chats/"+e.params.chat).get()).data();if(!chat)return;
  for(const u of chat.members.filter(x=>x!==m.by)){
    const t=(await db.doc(`userdata/${u}/private/fcm`).get()).data();if(!t||!t.token)continue;
    await admin.messaging().send({token:t.token,notification:{title:chat.name||"Titvi",body:m.kind==="text"?m.text.slice(0,80):"New message"},data:{chat:e.params.chat}}).catch(()=>{});}});
```
4. `firebase deploy --only functions,firestore:rules`.

## Deploying the rules
`firebase deploy --only firestore:rules`. The rules cover chats, messages (edit history, polls, reactions), statuses, calls (+captions, ICE), reels (+chunks, likes, comments), follows, game rooms, communities (+announcements) and the private two-step-verification PIN.

## Honest limits
Disappearing messages, hidden chats, two-step PIN and spam checks are enforced by the app, not the server: a modified client could bypass them. True server enforcement would need Cloud Functions.
