// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDMfM-vppldLP71Y74d1Vc3WdI51qiupNw",
  authDomain: "budget-tracker-d5893.firebaseapp.com",
  projectId: "budget-tracker-d5893",
  storageBucket: "budget-tracker-d5893.firebasestorage.app",
  messagingSenderId: "184192278802",
  appId: "1:184192278802:web:0929de3c8536d4297e93cb",
  measurementId: "G-G0RY0V1NFW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);