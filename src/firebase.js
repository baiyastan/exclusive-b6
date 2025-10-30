// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyCrLRNZ4UmWwL46yxZIltqV39WYm3jpdBw",
  authDomain: "register-a6.firebaseapp.com",
  projectId: "register-a6",
  storageBucket: "register-a6.firebasestorage.app",
  messagingSenderId: "210091763267",
  appId: "1:210091763267:web:08c42f3ee429e833f056f6",
  measurementId: "G-4RVZHQT22E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)