// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "tarwix-e50f6.firebaseapp.com",
  projectId: "tarwix-e50f6",
  storageBucket: "tarwix-e50f6.firebasestorage.app",
  messagingSenderId: "1043067032393",
  appId: "1:1043067032393:web:36fd84610551ddc17b4098"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()