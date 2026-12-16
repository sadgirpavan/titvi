// Firebase backend for the Android app and the hosted web version.
import { initializeApp } from "firebase/app";
import {
  initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, browserPopupRedirectResolver,
  onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  sendEmailVerification, sendPasswordResetEmail, signOut, reload, deleteUser, GoogleAuthProvider, signInWithPopup,
  RecaptchaVerifier, signInWithPhoneNumber
} from "firebase/auth";
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  collection, doc, getDoc, getDocs, setDoc, deleteDoc, onSnapshot, query, where, orderBy, limit
} from "firebase/firestore";
import { Capacitor } from "@capacitor/core";
import { firebaseConfig, iceServers } from "./firebase-config.js";

export const isNative = Capacitor.isNativePlatform();
export const configured = !String(firebaseConfig.apiKey || "").startsWith("PASTE");

const app = configured ? initializeApp(firebaseConfig) : null;
const auth = app ? initializeAuth(app, {
  persistence: [indexedDBLocalPersistence, browserLocalPersistence],
  ...(isNative ? {} : { popupRedirectResolver: browserPopupRedirectResolver })
}) : null;
const fs = app ? initializeFirestore(app, {
  localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
}) : null;

function mapErr(e) {
  const c = e && e.code;
  const code = c === "permission-denied" ? "permission_denied"
    : c === "resource-exhausted" ? "resource_exhausted"
    : c === "unavailable" ? "offline" : (c || "unknown");
  const err = new Error(e && e.message);
  err.code = code;
  return err;
}
class DocRef {
  constructor(ref) { this.ref = ref; this.id = ref.id; this.path = ref.path; }
  async get() { try { const s = await getDoc(this.ref); return { id: s.id, exists: s.exists(), data: () => s.data() }; } catch (e) { throw mapErr(e); } }
  async set(data) { try { await setDoc(this.ref, data); } catch (e) { throw mapErr(e); } }
  // deep-merges nested maps, e.g. {read:{uid:ts}} touches only that key
  async update(data) { try { await setDoc(this.ref, data, { merge: true }); } catch (e) { throw mapErr(e); } }
  async delete() { try { await deleteDoc(this.ref); } catch (e) { throw mapErr(e); } }
}
class Query {
  constructor(path, cons = []) { this.path = path; this.cons = cons; }
  where(f, op, v) { return new Query(this.path, [...this.cons, where(f, op, v)]); }
  orderBy(f, dir) { return new Query(this.path, [...this.cons, orderBy(f, dir)]); }
  limit(n) { return new Query(this.path, [...this.cons, limit(n)]); }
  doc(id) { return new DocRef(id ? doc(fs, this.path, id) : doc(collection(fs, this.path))); }
  onSnapshot(cb, onErr) {
    return onSnapshot(query(collection(fs, this.path), ...this.cons), { includeMetadataChanges: true },
      s => cb({ metadata: s.metadata, docs: s.docs.map(d => ({ id: d.id, data: () => d.data(), metadata: d.metadata })) }),
      e => onErr && onErr(mapErr(e)));
  }
}

export function makeBackend() {
  const gAvail = !isNative;
  return {
    kind: "firebase", configured, isNative,
    db: configured ? { collection: p => new Query(p), doc: p => new DocRef(doc(fs, p)) } : null,
    get uid() { return auth && auth.currentUser ? auth.currentUser.uid : null; },
    auth: {
      onUser: cb => auth ? onAuthStateChanged(auth, cb) : (cb(null), () => {}),
      register: async (email, pass) => { const c = await createUserWithEmailAndPassword(auth, email, pass); await sendEmailVerification(c.user); return c.user; },
      login: (email, pass) => signInWithEmailAndPassword(auth, email, pass),
      logout: () => signOut(auth),
      idToken: async () => (auth.currentUser ? auth.currentUser.getIdToken() : null),
      /* Play Store rule: the person can delete the account inside the app. Erases profile, contact info, private data,
         own reels and statuses, then the login itself. Messages already delivered stay in the other person's chat. */
      deleteAccount: async () => {
        const u = auth.currentUser; if (!u) return false; const uid = u.uid;
        const del = async p => { try { await deleteDoc(doc(fs, p)); } catch (e) {} };
        const eachDoc = async (path, cons, fn) => { try { const q = await getDocs(query(collection(fs, path), ...cons)); for (const d of q.docs) await fn(d); } catch (e) {} };
        await eachDoc("reels", [where("by", "==", uid), limit(100)], async d => {
          await eachDoc("reels/" + d.id + "/chunks", [], c => del(c.ref.path)); await del(d.ref.path); });
        await eachDoc("statuses", [where("by", "==", uid), limit(200)], d => del(d.ref.path));
        await eachDoc("userdata/" + uid + "/private", [], d => del(d.ref.path));
        await del("contacts/" + uid); await del("users/" + uid);
        await deleteUser(u);   // throws auth/requires-recent-login if the login is old: the person logs in again and repeats
        return true;
      },
      resendVerification: () => sendEmailVerification(auth.currentUser),
      resetPassword: email => sendPasswordResetEmail(auth, email),
      googleLogin: () => signInWithPopup(auth, new GoogleAuthProvider()),
      /* Phone OTP. Real SMS needs the Firebase Blaze plan; Firebase "test phone numbers" work free. */
      phoneAvailable: true,
      phoneStart: async (phone, holderId) => {
        try { if (window.__tvRc) { window.__tvRc.clear(); window.__tvRc = null; } } catch (e) {}
        const rc = new RecaptchaVerifier(auth, holderId, { size: "invisible" });
        window.__tvRc = rc;
        try { window.__tvConf = await signInWithPhoneNumber(auth, phone, rc); }
        catch (e) { try { rc.clear(); } catch (x) {} window.__tvRc = null; throw e; }
        return true;
      },
      phoneConfirm: async code => { if (!window.__tvConf) throw { code: "auth/missing-verification-id" }; const r = await window.__tvConf.confirm(code); window.__tvConf = null; return r.user; },
      googleAvailable: gAvail,
      refreshVerified: async () => {
        const u = auth.currentUser; if (!u) return false;
        await reload(u); if (u.emailVerified) await u.getIdToken(true); return u.emailVerified;
      },
      needsVerification: u => !!u && !u.emailVerified && u.providerData.some(p => p.providerId === "password")
    },
    priv: (u, name) => name === "contact" ? "contacts/" + u : "userdata/" + u + "/private/" + name,
    caps: { rtc: true, media: true, logout: true, readOnly: false, push: false },
    limits: { img: 1024, imgQ: 0.72, avatar: 256, docChars: 700000, vidBytes: 9e6, vidSec: 120 },
    ice: iceServers,
    label: "firebase",
    seed() {}, wipe() {}, usageBytes() { return 0; }
  };
}
