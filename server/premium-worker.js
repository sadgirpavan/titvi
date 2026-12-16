/* Titvi Premium verification server (Cloudflare Worker).
   The app never turns Premium on by itself. After a Google Play purchase the app sends the purchase token here;
   this worker (1) checks the Firebase login, (2) asks Google Play whether the subscription is real and active,
   (3) acknowledges it, (4) writes entitlements/{uid} in Firestore. Firestore rules forbid the app from writing that document.

   Secrets / variables (Workers -> Settings -> Variables):
     GOOGLE_SA_JSON   secret   service-account JSON key (it needs: Play Console "View financial data" + "Manage orders and subscriptions" access, and the Cloud Datastore User role on the Firebase project)
     FIREBASE_API_KEY text     the Web API key from firebaseConfig (apiKey)
     FIREBASE_PROJECT text     Firebase project id (e.g. titvi-54b53)
     PACKAGE_NAME     text     Android package, e.g. com.titvi.app
     ALLOW_ORIGIN     text     optional, e.g. https://sadgirpavan.github.io (default *)
   Routes: POST /verify {purchaseToken, productId}   POST /refresh {}   (both need "Authorization: Bearer <Firebase ID token>")
   NOT TESTED against the real Google services yet: test with a Play license-tester account first. */

const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const enc=s=>new TextEncoder().encode(s);
async function accessToken(env,scope){
  const sa=JSON.parse(env.GOOGLE_SA_JSON),now=Math.floor(Date.now()/1000);
  const head=b64u(enc(JSON.stringify({alg:"RS256",typ:"JWT"}))),body=b64u(enc(JSON.stringify({iss:sa.client_email,scope,aud:"https://oauth2.googleapis.com/token",iat:now,exp:now+3000})));
  const pem=sa.private_key.replace(/-----[^-]+-----/g,"").replace(/\s+/g,"");
  const key=await crypto.subtle.importKey("pkcs8",Uint8Array.from(atob(pem),c=>c.charCodeAt(0)),{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["sign"]);
  const sig=b64u(await crypto.subtle.sign("RSASSA-PKCS1-v1_5",key,enc(head+"."+body)));
  const r=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:"grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion="+head+"."+body+"."+sig});
  const j=await r.json();if(!j.access_token)throw new Error("google token failed");return j.access_token}
async function who(env,idToken){
  const r=await fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key="+env.FIREBASE_API_KEY,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({idToken})});
  const j=await r.json();const u=j.users&&j.users[0];if(!u)return null;
  const phone=!!(u.providerUserInfo||[]).find(p=>p.providerId==="phone");
  return (u.emailVerified||phone)?u.localId:null}
const fsBase=env=>"https://firestore.googleapis.com/v1/projects/"+env.FIREBASE_PROJECT+"/databases/(default)/documents";
const V=x=>x===null||x===undefined?{nullValue:null}:typeof x==="boolean"?{booleanValue:x}:typeof x==="number"?{integerValue:String(Math.round(x))}:typeof x==="string"?{stringValue:x}:Array.isArray(x)?{arrayValue:{values:x.map(V)}}:{mapValue:{fields:Object.fromEntries(Object.entries(x).map(([k,v])=>[k,V(v)]))}};
const fromV=v=>v.stringValue!==undefined?v.stringValue:v.integerValue!==undefined?Number(v.integerValue):v.booleanValue!==undefined?v.booleanValue:v.arrayValue?(v.arrayValue.values||[]).map(fromV):v.mapValue?Object.fromEntries(Object.entries(v.mapValue.fields||{}).map(([k,x])=>[k,fromV(x)])):null;
async function getDoc(env,tok,path){
  const r=await fetch(fsBase(env)+"/"+path,{headers:{authorization:"Bearer "+tok}});
  if(r.status===404)return null;const j=await r.json();return j.fields?Object.fromEntries(Object.entries(j.fields).map(([k,v])=>[k,fromV(v)])):null}
async function putDoc(env,tok,path,obj,onlyIfNew){
  const q=onlyIfNew?"?currentDocument.exists=false":"";
  const r=await fetch(fsBase(env)+"/"+path+q,{method:"PATCH",headers:{authorization:"Bearer "+tok,"content-type":"application/json"},body:JSON.stringify({fields:V(obj).mapValue.fields})});
  return r.ok}
async function sha256(s){return [...new Uint8Array(await crypto.subtle.digest("SHA-256",enc(s)))].map(b=>b.toString(16).padStart(2,"0")).join("")}
const STATE={SUBSCRIPTION_STATE_ACTIVE:"active",SUBSCRIPTION_STATE_IN_GRACE_PERIOD:"grace",SUBSCRIPTION_STATE_CANCELED:"canceled",SUBSCRIPTION_STATE_ON_HOLD:"hold",SUBSCRIPTION_STATE_PAUSED:"hold",SUBSCRIPTION_STATE_EXPIRED:"expired"};
async function checkPlay(env,tok,token){
  const r=await fetch("https://androidpublisher.googleapis.com/androidpublisher/v3/applications/"+env.PACKAGE_NAME+"/purchases/subscriptionsv2/tokens/"+encodeURIComponent(token),{headers:{authorization:"Bearer "+tok}});
  if(!r.ok)return null;return r.json()}
async function acknowledge(env,tok,productId,token){
  await fetch("https://androidpublisher.googleapis.com/androidpublisher/v3/applications/"+env.PACKAGE_NAME+"/purchases/subscriptions/"+encodeURIComponent(productId)+"/tokens/"+encodeURIComponent(token)+":acknowledge",{method:"POST",headers:{authorization:"Bearer "+tok,"content-type":"application/json"},body:"{}"})}

async function handle(req,env){
  const url=new URL(req.url),route=url.pathname;
  if(req.method!=="POST"||(route!=="/verify"&&route!=="/refresh"))return {status:404,body:{ok:false,error:"not found"}};
  const idToken=(req.headers.get("authorization")||"").replace(/^Bearer /i,"");
  if(!idToken)return {status:401,body:{ok:false,error:"login"}};
  const uid=await who(env,idToken);if(!uid)return {status:401,body:{ok:false,error:"login"}};
  const body=await req.json().catch(()=>({}));
  const gt=await accessToken(env,"https://www.googleapis.com/auth/androidpublisher https://www.googleapis.com/auth/datastore");
  const old=await getDoc(env,gt,"entitlements/"+uid);
  let token,productId;
  if(route==="/refresh"){if(!old||!old.purchaseToken)return {status:404,body:{ok:false,error:"none"}};token=old.purchaseToken;productId=old.productId}
  else{token=String(body.purchaseToken||"");productId=String(body.productId||"")}
  if(!token||token.length>2000)return {status:400,body:{ok:false,error:"token"}};
  const hash=await sha256(token);
  const bound=await getDoc(env,gt,"purchaseTokens/"+hash);
  if(bound&&bound.uid&&bound.uid!==uid)return {status:409,body:{ok:false,error:"used by another account"}};
  const sub=await checkPlay(env,gt,token);
  if(!sub)return {status:402,body:{ok:false,error:"not found at Google Play"}};
  const line=(sub.lineItems||[])[0]||{};
  const status=STATE[sub.subscriptionState]||"expired";
  const expiresAt=Date.parse(line.expiryTime||"")||0;
  if(!line.productId||(productId&&line.productId!==productId))return {status:400,body:{ok:false,error:"product mismatch"}};
  if(sub.acknowledgementState==="ACKNOWLEDGEMENT_STATE_PENDING"&&(status==="active"||status==="grace"))await acknowledge(env,gt,line.productId,token);
  if(!bound)await putDoc(env,gt,"purchaseTokens/"+hash,{uid,ts:Date.now()},true);
  const plan=/year/i.test((line.offerDetails&&line.offerDetails.basePlanId)||"")?"yearly":"monthly";
  const hist=Array.isArray(old&&old.history)?old.history.slice(-19):[];
  const orderId=sub.latestOrderId||"";
  if(orderId&&!hist.some(x=>x.orderId===orderId))hist.push({ts:Date.parse(sub.startTime||"")||Date.now(),orderId,plan,productId:line.productId});
  const doc={status,plan,productId:line.productId,expiresAt,autoRenew:!!(line.autoRenewingPlan&&line.autoRenewingPlan.autoRenewEnabled),purchaseToken:token,checkedAt:Date.now(),history:hist};
  await putDoc(env,gt,"entitlements/"+uid,doc,false);
  return {status:200,body:{ok:true,status,expiresAt,plan}}}

export default {async fetch(req,env){
  const cors={"access-control-allow-origin":env.ALLOW_ORIGIN||"*","access-control-allow-headers":"authorization,content-type","access-control-allow-methods":"POST,OPTIONS"};
  if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
  try{const r=await handle(req,env);return new Response(JSON.stringify(r.body),{status:r.status,headers:Object.assign({"content-type":"application/json"},cors)})}
  catch(e){return new Response(JSON.stringify({ok:false,error:"server"}),{status:500,headers:Object.assign({"content-type":"application/json"},cors)})}}};
