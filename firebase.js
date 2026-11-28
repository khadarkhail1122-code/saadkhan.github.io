import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
const firebaseConfig = {
    apiKey: "AIzaSyBarqwyS3zex6FVOFVP2yGRU7KVI8kor3I",
    authDomain: "sk-portfolio-568aa.firebaseapp.com",
    projectId: "sk-portfolio-568aa",
    storageBucket: "sk-portfolio-568aa.firebasestorage.app",
    messagingSenderId: "224499160870",
    appId: "1:224499160870:web:3c27bb09565943305953e7"
};
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
