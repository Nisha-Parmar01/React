import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDRYNjxI1hHGYcjSJUWqSAR_NH1_wK5KHo",
  authDomain: "blog-app-156be.firebaseapp.com",
  projectId: "blog-app-156be",
  storageBucket: "blog-app-156be.firebasestorage.app",
  messagingSenderId: "260499362012",
  appId: "1:260499362012:web:f1afc18cd0cfb569b0e419"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;