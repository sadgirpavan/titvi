// Firebase SDK चा फक्त लागणारा भाग → www/fb.sdk.js (GitHub Actions मध्ये esbuild ने बनतो)
import { initializeApp } from 'firebase/app';
import {
  initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, onAuthStateChanged, connectAuthEmulator,
  createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail,
  signOut, deleteUser, EmailAuthProvider, reauthenticateWithCredential
} from 'firebase/auth';
import {
  initializeFirestore, persistentLocalCache, connectFirestoreEmulator, doc, collection, setDoc, getDoc, deleteDoc,
  query, where, orderBy, limitToLast, onSnapshot, documentId, serverTimestamp, Timestamp
} from 'firebase/firestore';
window.TitviFB = {
  initializeApp, initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, onAuthStateChanged, connectAuthEmulator,
  createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail,
  signOut, deleteUser, EmailAuthProvider, reauthenticateWithCredential,
  initializeFirestore, persistentLocalCache, connectFirestoreEmulator, doc, collection, setDoc, getDoc, deleteDoc,
  query, where, orderBy, limitToLast, onSnapshot, documentId, serverTimestamp, Timestamp
};
