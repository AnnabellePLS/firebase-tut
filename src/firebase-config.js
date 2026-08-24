// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDLub1MfacO-ukXvgusn8Jo1uvd0KR--ME",
  authDomain: "fir-tut-6865c.firebaseapp.com",
  projectId: "fir-tut-6865c",
  storageBucket: "fir-tut-6865c.firebasestorage.app",
  messagingSenderId: "1095084423488",
  appId: "1:1095084423488:web:37098023884c687b2c22a5",
  measurementId: "G-S0378BVHEP",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
