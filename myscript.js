// =======================
// IMPORT FIREBASE
// =======================
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-analytics.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";

// =======================
// CONFIG
// =======================
const firebaseConfig = {
  apiKey: "AIzaSyBUWt7bbYC8s5DG4ZzjVktMNe465GTuyyA",
  authDomain: "auth-firebase-85e5f.firebaseapp.com",
  projectId: "auth-firebase-85e5f",
  storageBucket: "auth-firebase-85e5f.firebasestorage.app",
  messagingSenderId: "832289518621",
  appId: "1:832289518621:web:ae58f52708241390b9c2f4",
  measurementId: "G-9Z6Z59H1YF"
};

// =======================
// INIT
// =======================
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

// =======================
// SIGN UP
// =======================
const signUpForm = document.querySelector(".sign-up-form");

signUpForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = signUpForm.querySelector('input[name="name"]').value;
  const email = signUpForm.querySelector('input[name="email"]').value;
  const password = signUpForm.querySelector('input[name="password"]').value;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // update display name di auth
    await updateProfile(user, {
      displayName: name
    });

    // simpan ke firestore
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      name: name,
      email: email,
      createdAt: new Date()
    });

    console.log("User created & saved:", user);
    alert("Sign up berhasil 🎉");

  } catch (error) {
    console.error(error.message);
    alert(error.message);
  }
});

// =======================
// SIGN IN
// =======================
const signInForm = document.querySelector(".sign-in-form");

signInForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = signInForm.querySelector('input[name="username"]').value;
  const password = signInForm.querySelector('input[name="password"]').value;

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    console.log("Login success:", user);
    alert("Login berhasil 🚀");

    // contoh redirect
    // window.location.href = "dashboard.html";

  } catch (error) {
    console.error(error.message);
    alert(error.message);
  }
});