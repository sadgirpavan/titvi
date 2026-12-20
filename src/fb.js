// Firebase side of Gapp: sign-in, private rooms, live messages, stories, calls.
import { initializeApp } from "firebase/app";
import {
  initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, onAuthStateChanged,
  createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification,
  sendPasswordResetEmail, signOut, deleteUser, EmailAuthProvider, reauthenticateWithCredential
} from "firebase/auth";
import {
  initializeFirestore, persistentLocalCache, doc, collection, setDoc, getDoc, getDocs, deleteDoc,
  query, where, orderBy, limit, onSnapshot, documentId, arrayUnion, arrayRemove, deleteField
} from "firebase/firestore";
import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";
import { firebaseConfig } from "./firebase-config.js";
import { Capacitor } from "@capacitor/core";
import { Filesystem, Directory, Encoding } from "@capacitor/filesystem";

/* A copy of every photo, voice note and file part that this phone has opened, so it stays after the server copy goes. */
const onPhone = Capacitor.isNativePlatform();
const cpath = i => "media/" + String(i).replace(/[^\w~-]/g, "_") + ".txt";
const cget = async i => { if (!onPhone) return null; try { return JSON.parse((await Filesystem.readFile({ path: cpath(i), directory: Directory.Data, encoding: Encoding.UTF8 })).data); } catch { return null; } };
const cput = async (i, v) => { if (!onPhone) return; try { await Filesystem.writeFile({ path: cpath(i), directory: Directory.Data, encoding: Encoding.UTF8, data: JSON.stringify(v), recursive: true }); } catch {} };
export const media = onPhone ? {
  clear: () => Filesystem.rmdir({ path: "media", directory: Directory.Data, recursive: true }).catch(() => {}),
  put: (id, json) => Filesystem.writeFile({ path: cpath(id), directory: Directory.Data, encoding: Encoding.UTF8, data: json, recursive: true }),
  // One text file: a first line "GAPP1", then one line per item: name, tab, content.
  async backup(onP, c) {
    const list = (await Filesystem.readdir({ path: "media", directory: Directory.Data }).catch(() => ({ files: [] }))).files.map(f => f.name || f).filter(n => n.endsWith(".txt"));
    const name = "Gapp-backup-" + new Date().toISOString().slice(0, 10) + ".gapp";
    await Filesystem.writeFile({ path: name, directory: Directory.Cache, encoding: Encoding.UTF8, data: "GAPP1\n" });
    let k = 0;
    for (const n of list) {
      if (c?.off) return null;
      try { const d = await Filesystem.readFile({ path: "media/" + n, directory: Directory.Data, encoding: Encoding.UTF8 }); await Filesystem.appendFile({ path: name, directory: Directory.Cache, encoding: Encoding.UTF8, data: n.slice(0, -4) + "\t" + d.data + "\n" }); } catch {}
      onP?.(++k / list.length);
    }
    return { uri: (await Filesystem.getUri({ path: name, directory: Directory.Cache })).uri, name, count: list.length };
  }
} : null;

export const configured = !String(firebaseConfig.apiKey || "").startsWith("PASTE");
const app = configured ? initializeApp(firebaseConfig) : null;
const auth = app && initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
const db = app && initializeFirestore(app, { localCache: persistentLocalCache(), ignoreUndefinedProperties: true });

// Gapp AI: Google's Gemini through Firebase AI Logic. No API key lives in the app; the
// Firebase project must have AI Logic turned on with the "Gemini Developer API" (free tier).
const AI_MODELS = { online: ["gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.5-flash-lite"], basic: ["gemini-3.5-flash-lite", "gemini-3.8-flash"] };
export const ai = {
  async ask(turns, opts = {}) {
    if (!app) throw new Error("no-firebase");
    const svc = getAI(app, { backend: new GoogleAIBackend() });
    let last;
    for (const name of AI_MODELS[opts.mode] || AI_MODELS.basic) {
      try {
        const model = getGenerativeModel(svc, { model: name, systemInstruction: opts.system });
        const chat = model.startChat({ history: turns.slice(0, -1).map(x => ({ role: x.r === "me" ? "user" : "model", parts: [{ text: x.t }] })) });
        const res = await chat.sendMessage(turns[turns.length - 1].t);
        return res.response.text();
      } catch (e) { last = e; if (!/not.?found|404|not supported|unsupported model|quota|429|RESOURCE_EXHAUSTED/i.test(String(e && e.message || e))) break; }
    }
    throw last;
  }
};

export const account = {
  watch: fn => onAuthStateChanged(auth, fn),
  user: () => auth.currentUser,
  async signUp(email, pass) {
    const c = await createUserWithEmailAndPassword(auth, email, pass);
    await sendEmailVerification(c.user);
    return c.user;
  },
  async signIn(email, pass) { return (await signInWithEmailAndPassword(auth, email, pass)).user; },
  resend: () => sendEmailVerification(auth.currentUser),
  async verified() {
    await auth.currentUser.reload();
    if (!auth.currentUser.emailVerified) return false;
    await auth.currentUser.getIdToken(true);
    return true;
  },
  reset: email => sendPasswordResetEmail(auth, email),
  signOut: () => signOut(auth),
  async remove(pass) {
    const u = auth.currentUser;
    await reauthenticateWithCredential(u, EmailAuthProvider.credential(u.email, pass));
    await deleteDoc(D("mail", u.email.toLowerCase())).catch(() => {});
    await deleteDoc(D("people", u.uid)).catch(() => {});
    await deleteUser(u);
  }
};

const code = e => ({ "permission-denied": "invalid_argument", "resource-exhausted": "quota_exceeded", unavailable: "unavailable" }[e?.code] || "other");
// Everything of Gapp lives under gapp/v1, apart from the other app in the same Firebase project.
const D = (...p) => doc(db, "gapp", "v1", ...p), C = (...p) => collection(db, "gapp", "v1", ...p);
const run = async fn => { try { return await fn(); } catch (e) { console.warn("gapp", e?.code || e); throw { code: code(e) }; } };
const PAGE = 120;

export function makeBackend(me, email) {
  const cb = {}, timer = {}, rooms = new Map(), msgs = new Map(), reads = new Map(), people = new Map(), stories = new Map(), calls = new Map(), reels = new Map(), rlA = new Map(), rlB = new Map();
  const roomOff = new Map(), peopleOff = new Map(), where4 = new Map();
  let ready = false, fail = null;
  const flat = M => { const o = new Map(); for (const m of M.values()) for (const [k, v] of m) o.set(k, v); return o; };
  const data = { rooms: () => new Map(rooms), msgs: () => flat(msgs), reads: () => flat(reads), people: () => new Map(people), stories: () => new Map(stories), calls: () => new Map(calls), reels: () => new Map(reels) };
  const emit = c => { if (!ready || !cb[c]) return; clearTimeout(timer[c]); timer[c] = setTimeout(() => cb[c](data[c](), false), 30); };
  const open = () => { if (ready) return; ready = true; for (const c in cb) emit(c); };
  const contacts = () => { const s = new Set([me]); for (const r of rooms.values()) if (r.t === "d" && !(r.bl && Object.values(r.bl).some(Boolean))) r.m.forEach(u => s.add(u)); return [...s].slice(0, 400); };
  const needPeople = () => {
    const s = new Set([me]); for (const r of rooms.values()) (r.m || []).forEach(u => s.add(u)); for (const x of stories.values()) s.add(x.u); for (const x of reels.values()) s.add(x.u);
    const miss = [...s].filter(u => !peopleOff.has(u));
    for (let i = 0; i < miss.length; i += 30) {
      const part = miss.slice(i, i + 30);
      const off = onSnapshot(query(C("people"), where(documentId(), "in", part)), q => { q.docs.forEach(d => people.set(d.id, { ...d.data(), id: d.id })); emit("people"); }, () => part.forEach(u => peopleOff.delete(u)));
      part.forEach(u => peopleOff.set(u, off));
    }
  };
  const joinRoom = id => {
    if (roomOff.has(id)) return;
    const a = onSnapshot(query(C("rooms", id, "msgs"), orderBy("at", "desc"), limit(PAGE)), q => {
      msgs.set(id, new Map(q.docs.map(d => [d.id, { ...d.data(), id: d.id, k: id }]))); q.docs.forEach(d => where4.set(d.id, id)); emit("msgs");
    }, () => {});
    const b = onSnapshot(C("rooms", id, "reads"), q => { reads.set(id, new Map(q.docs.map(d => [id + "~" + d.id, { at: 0, ...d.data(), k: id, u: d.id }]))); emit("reads"); }, () => {});
    roomOff.set(id, () => { a(); b(); });
  };
  const stop = [
    onSnapshot(query(C("rooms"), where("m", "array-contains", me)), { includeMetadataChanges: true }, q => {
      rooms.clear(); q.docs.forEach(d => rooms.set(d.id, { ...d.data(), id: d.id }));
      for (const id of rooms.keys()) joinRoom(id);
      for (const [id, off] of roomOff) if (!rooms.has(id)) { off(); roomOff.delete(id); msgs.delete(id); reads.delete(id); emit("msgs"); }
      needPeople(); emit("rooms");
      if (!q.metadata.fromCache || rooms.size) setTimeout(open, 250);
    }, e => fail?.(e)),
    onSnapshot(query(C("stories"), where("to", "array-contains", me)), q => { stories.clear(); q.docs.forEach(d => stories.set(d.id, { ...d.data(), id: d.id })); needPeople(); emit("stories"); }, () => {}),
    // Reels: public ones, and the ones shared with me (friends only, or only me).
    ...[["pub", "==", true, rlA], ["to", "array-contains", me, rlB]].map(([k, o, v, M]) => onSnapshot(query(C("reels"), where(k, o, v), limit(150)), q => {
      M.clear(); q.docs.forEach(d => M.set(d.id, { ...d.data(), id: d.id })); reels.clear(); for (const [i, x] of [...rlA, ...rlB]) reels.set(i, x); needPeople(); emit("reels");
    }, () => {})),
    onSnapshot(query(C("calls"), where("p", "array-contains", me)), q => { calls.clear(); q.docs.forEach(d => calls.set(d.id, { ...d.data(), id: d.id })); emit("calls"); }, () => {})
  ];
  needPeople();
  setTimeout(open, 6000);
  setDoc(D("mail", email.toLowerCase()), { u: me }).catch(() => {});

  const ref = (c, i, d) => {
    if (c === "msgs") return D("rooms", d?.k || where4.get(i) || "none", "msgs", i);
    if (c === "reads") { const [k, u] = i.split("~"); return D("rooms", k, "reads", u); }
    return D(c, i);
  };
  // Firestore finishes a write only when the server answers. Offline, it is already queued on the phone.
  const queued = p => Promise.race([p, new Promise(r => setTimeout(r, navigator.onLine === false ? 50 : 8000))]);
  return {
    live: true, native: true,
    watch(c, fn, bad) { cb[c] = fn; if (c === "rooms") fail = bad; emit(c); },
    set: (c, i, d) => run(async () => {
      if (c === "rooms") { const s = await getDoc(D("rooms", i)); if (s.exists()) return; }
      if (c === "stories" || c === "pics" && d.st) {
        // Who may see a status: all contacts, only the picked ones, or all but some; mentioned people always.
        const all = contacts(); let to = Array.isArray(d.only) ? d.only.filter(u => all.includes(u)) : all;
        if (Array.isArray(d.skip)) to = to.filter(u => !d.skip.includes(u));
        d = { ...d, to: [...new Set([me, ...to, ...(d.mn || []).filter(u => all.includes(u))])].slice(0, 400) }; delete d.only; delete d.skip;
      }
      if (c === "pics") d = { ...d, u: me };
      if (c === "msgs") where4.set(i, d.k);
      if (c === "pics" && d.n) return setDoc(ref(c, i, d), d); // part of a file: wait until the server has it
      return queued(setDoc(ref(c, i, d), d, c === "people" || c === "reads" ? { merge: true } : {}));
    }),
    update: (c, i, d) => run(() => queued(setDoc(ref(c, i, d), d, { merge: true }))),
    del: (c, i) => run(() => queued(deleteDoc(ref(c, i)))),
    one: (c, i) => run(async () => {
      if (c === "pics") { const h = await cget(i); if (h) return h; }
      const s = await getDoc(ref(c, i)), v = s.exists() ? s.data() : null;
      if (c === "pics" && v && !v.st && !v.rl && typeof v.d === "string") cput(i, { d: v.d });
      return v;
    }),
    room: id => run(async () => { const q = await getDocs(query(C("rooms", id, "msgs"), orderBy("at", "desc"), limit(1000))); q.docs.forEach(d => where4.set(d.id, id)); return q.docs.map(d => ({ ...d.data(), id: d.id, k: id })); }),
    more: id => (msgs.get(id)?.size || 0) >= PAGE,
    find: mail => run(async () => { const s = await getDoc(D("mail", mail.trim().toLowerCase())); if (!s.exists()) return null; const u = s.data().u, p = await getDoc(D("people", u)); if (p.exists()) { people.set(u, { ...p.data(), id: u }); emit("people"); } return u; }),
    members: (id, add, u) => run(() => setDoc(D("rooms", id), { m: add ? arrayUnion(u) : arrayRemove(u) }, { merge: true })),
    typing: k => setDoc(D("rooms", k, "reads", me), { k, u: me, ty: Date.now() }, { merge: true }).catch(() => {}),
    here: on => setDoc(D("people", me), { on: on ? Date.now() : 0 }, { merge: true }).catch(() => {}),
    // Find by phone number: the doc id is a one-way code of the number, the doc only says whose it is.
    tel: (() => {
      const H = async n => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("gapp-tel:" + n)))].map(b => b.toString(16).padStart(2, "0")).join("");
      const got = async u => { const p = await getDoc(D("people", u)); if (p.exists()) { people.set(u, { ...p.data(), id: u }); emit("people"); } return u; };
      return {
        set: (n, old) => run(async () => { const h = await H(n), s = await getDoc(D("tel", h)); if (s.exists()) return s.data().u === me; await setDoc(D("tel", h), { u: me }); if (old && old !== n) await deleteDoc(D("tel", await H(old))).catch(() => {}); return true; }),
        drop: n => run(async () => { await deleteDoc(D("tel", await H(n))).catch(() => {}); }),
        find: n => run(async () => { const s = await getDoc(D("tel", await H(n))); return s.exists() ? got(s.data().u) : null; })
      };
    })(),
    // Titvi ID (@username): names/{id} says whose it is; the people doc also carries it (h) so others can see it.
    nm: (() => {
      const got = async u => { const p = await getDoc(D("people", u)); if (p.exists()) { people.set(u, { ...p.data(), id: u }); emit("people"); } return u; };
      return {
        set: (h, old) => run(async () => { const s = await getDoc(D("names", h)); if (s.exists() && s.data().u !== me) return false; if (!s.exists()) await setDoc(D("names", h), { u: me });
          await setDoc(D("people", me), { h }, { merge: true }); if (old && old !== h) await deleteDoc(D("names", old)).catch(() => {}); return true; }),
        drop: h => run(async () => { await deleteDoc(D("names", h)).catch(() => {}); await setDoc(D("people", me), { h: "" }, { merge: true }); }),
        find: h => run(async () => { const s = await getDoc(D("names", h)); return s.exists() ? got(s.data().u) : null; })
      };
    })(),
    // Phones logged in to this account: a private doc only the owner can read (outside gapp/v1, already allowed by the rules).
    dev: (() => { const R = doc(db, "userdata", me, "private", "gappdev"); return {
      watch: fn => onSnapshot(R, s => fn(s.exists() ? s.data() : {}), () => {}),
      put: d => setDoc(R, d, { merge: true }).catch(() => {}),
      drop: id => setDoc(R, { devs: { [id]: deleteField() }, kick: { [id]: Date.now() } }, { merge: true })
    }; })(),
    report: d => run(() => setDoc(doc(C("reports")), { ...d, by: me, at: Date.now() })),
    call: {
      make: d => run(async () => { const r = doc(C("calls")); await setDoc(r, d); return r.id; }),
      put: (id, d) => run(() => setDoc(D("calls", id), d, { merge: true })),
      drop: id => deleteDoc(D("calls", id)).catch(() => {}),
      watch: (id, fn) => onSnapshot(D("calls", id), s => fn(s.exists() ? s.data() : null), () => fn(null)),
      ice: (id, c) => setDoc(doc(C("calls", id, "ice")), { u: me, c }).catch(() => {}),
      onIce: (id, fn) => { const had = new Set(); return onSnapshot(C("calls", id, "ice"), q => q.docs.forEach(d => { if (!had.has(d.id)) { had.add(d.id); if (d.data().u !== me) fn(d.data().c); } }), () => {}); }
    },
    close() { stop.forEach(f => f()); roomOff.forEach(f => f()); new Set(peopleOff.values()).forEach(f => f()); }
  };
}
