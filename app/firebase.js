// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBAalHsxZ5DcHVxnKquKYQRS_l2pMZzGlc",
  authDomain: "appauth-ad4c1.firebaseapp.com",
  projectId: "appauth-ad4c1",
  storageBucket: "appauth-ad4c1.firebasestorage.app",
  messagingSenderId: "368080131134",
  appId: "1:368080131134:web:bf30f8f8803d9026d4ed6f",
  measurementId: "G-Y92KNEPYGY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);