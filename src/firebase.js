import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = { apiKey: "AIzaSyDummyKey", authDomain: "benessere-app.firebaseapp.com", projectId: "benessere-app", storageBucket: "benessere-app.appspot.com", messagingSenderId: "1234567890", appId: "1:1234567890:web:dummy" };
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
