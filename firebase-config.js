// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getDatabase,
  ref,
  onValue,
  get,
  update,
  set,
  push,
  remove,
  runTransaction
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

export const firebaseConfig = {
  apiKey: "AIzaSyDUxNw-HNn-pIoCYx-hNhhp0OznFg02-2I",
  authDomain: "gameid-bazaar.firebaseapp.com",
  databaseURL: "https://gameid-bazaar-default-rtdb.firebaseio.com",
  projectId: "gameid-bazaar",
  storageBucket: "gameid-bazaar.firebasestorage.app",
  messagingSenderId: "525280285138",
  appId: "1:525280285138:web:447c25cd27cf3b9ba4380b",
  measurementId: "G-TSBYFYXS8N"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);

export {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  ref,
  onValue,
  get,
  update,
  set,
  push,
  remove,
  runTransaction
};

export function parseBool(v) {
  if (typeof v === "boolean") return v;
  return String(v || "").trim().toLowerCase() === "true";
}

export function escHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
