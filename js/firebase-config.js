
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDqu9X65CQMM2dgHEpISbBOkbIAd1VUYLE",
  authDomain: "anaqa-dz-4e61c.firebaseapp.com",
  projectId: "anaqa-dz-4e61c",
  storageBucket: "anaqa-dz-4e61c.firebasestorage.app",
  messagingSenderId: "471146508844",
  appId: "1:471146508844:web:0574642dc0da7a54ba5789",
  measurementId: "G-HFWTBWCLY3"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
