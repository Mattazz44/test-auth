import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";

// CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyBUWt7bbYC8s5DG4ZzjVktMNe465GTuyyA",
  authDomain: "auth-firebase-85e5f.firebaseapp.com",
  projectId: "auth-firebase-85e5f",
  storageBucket: "auth-firebase-85e5f.firebasestorage.app",
  messagingSenderId: "832289518621",
  appId: "1:832289518621:web:ae58f52708241390b9c2f4",
  measurementId: "G-9Z6Z59H1YF"
};

// INIT
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ELEMENT
const list = document.getElementById("user-list");
const emptyMsg = document.getElementById("empty-msg");

// LOAD DATA
async function loadUsers() {
  try {
    const querySnapshot = await getDocs(collection(db, "users"));

    list.innerHTML = "";

    if (querySnapshot.empty) {
      emptyMsg.textContent = "Belum ada user 😢";
      return;
    }

    emptyMsg.textContent = "";

    querySnapshot.forEach((doc) => {
      const data = doc.data();

      const card = document.createElement("div");
      card.classList.add("card");

      const initial = data.name?.charAt(0).toUpperCase() || "?";

      card.innerHTML = `
        <div class="avatar">${initial}</div>
        <div class="name">${data.name}</div>
        <div class="email">${data.email}</div>
      `;

      list.appendChild(card);
    });

  } catch (error) {
    console.error(error);
    emptyMsg.textContent = "Error load data 😢";
  }
}

loadUsers();