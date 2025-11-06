// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // ✅ Import Firestore

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyByaOyjoi3FgcEUb67b2poEg6qFjjpMepQ",
  authDomain: "aplikasi-nilai-mahasiswa-ae6d0.firebaseapp.com",
  projectId: "aplikasi-nilai-mahasiswa-ae6d0",
  storageBucket: "aplikasi-nilai-mahasiswa-ae6d0.firebasestorage.app",
  messagingSenderId: "743738514917",
  appId: "1:743738514917:web:a4380e64d8d35254b9e30c",
  measurementId: "G-S07YZQ8E8H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firestore
const db = getFirestore(app);

// Optional: export agar bisa digunakan di file lain
export { db };
