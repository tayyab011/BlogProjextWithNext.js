// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCxUAMPdI7Ev5BlUyuvZK09bxCiOyJN_Tk",
  authDomain: "blog-b362e.firebaseapp.com",
  projectId: "blog-b362e",
  storageBucket: "blog-b362e.firebasestorage.app",
  messagingSenderId: "185779500322",
  appId: "1:185779500322:web:9d73bf5f8c6906af30217b",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);