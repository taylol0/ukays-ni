// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
   apiKey: "AIzaSyCMYjpgMCAF3oAMUdifB7uK31Mq37gnhT8",
  authDomain: "ukayukay-6ac79.firebaseapp.com",
  projectId: "ukayukay-6ac79",
  storageBucket: "ukayukay-6ac79.firebasestorage.app",
  messagingSenderId: "927861455163",
  appId: "1:927861455163:web:806e95e32394ab7cb0df1e",
  measurementId: "G-JLGT77LP4X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)