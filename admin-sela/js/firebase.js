import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCWl4JXapvAFRkMVwy4VJusEf1dwKCv9a0",
  authDomain: "admin-sela-25a3a.firebaseapp.com",
  projectId: "admin-sela-25a3a",
  storageBucket: "admin-sela-25a3a.firebasestorage.app",
  messagingSenderId: "20588093588",
  appId: "1:20588093588:web:7d9506a934555637c51481",
  measurementId: "G-3640V6JGJH"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

console.log("FIREBASE LOADED");
