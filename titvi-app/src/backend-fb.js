// Firebase backend for the Android app and the hosted web version.
import { initializeApp } from "firebase/app";
import {
  initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, browserPopupRedirectResolver,
  onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  sendEmailVerification, sendPasswordResetEmail, signOut, reload, GoogleAuthProvider, signInWithPopup
} from "firebase/auth";
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  collection, doc, getDoc, setDoc, deleteDoc, onSnapshot, query, where, orderBy, limit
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
      resendVerification: () => sendEmailVerification(auth.currentUser),
      resetPassword: email => sendPasswordResetEmail(auth, email),
      googleLogin: () => signInWithPopup(auth, new GoogleAuthProvider()),
      googleAvailable: gAvail,
      refreshVerified: async () => {
        const u = auth.currentUser; if (!u) return false;
        await reload(u); if (u.emailVerified) await u.getIdToken(true); return u.emailVerified;
      },
      needsVerification: u => !!u && !u.emailVerified && u.providerData.some(p => p.providerId === "password")
    },
    priv: (u, name) => name === "contact" ? "contacts/" + u : "userdata/" + u + "/private/" + name,
    caps: { rtc: true, media: true, logout: true, readOnly: false, push: false },
    limits: { img: 1024, imgQ: 0.72, avatar: 256, docChars: 700000, vidBytes: 5e6, vidSec: 30 },
    ice: iceServers,
    label: "firebase",
    seed() {}, wipe() {}, usageBytes() { return 0; }
  };
}
