import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAqjXYGHZDdDLIRmYiKKE0xquskIfig1fY",
  authDomain: "cruise-ship-management-5ebcb.firebaseapp.com",
  projectId: "cruise-ship-management-5ebcb",
  storageBucket: "cruise-ship-management-5ebcb.firebasestorage.app",
  messagingSenderId: "923417561166",
  appId: "1:923417561166:web:ce09b71efe9297f92e5b1f"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };