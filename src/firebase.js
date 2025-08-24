// For Firebase JS SDK v7.20.0 and later, measurementId is optional
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAHlkkoZYA1gbjnVU7LVLuYWx8QtdrKxgE",
  authDomain: "crm-system-3ce09.firebaseapp.com",
  projectId: "crm-system-3ce09",
  storageBucket: "crm-system-3ce09.firebasestorage.app",
  messagingSenderId: "111036529254",
  appId: "1:111036529254:web:f5e891c3ef50830a8c4ba7",
  measurementId: "G-Y53PQ0TXC2"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };