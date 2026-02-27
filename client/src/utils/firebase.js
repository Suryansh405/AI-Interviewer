
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-b854d.firebaseapp.com",
  projectId: "interviewiq-b854d",
  storageBucket: "interviewiq-b854d.firebasestorage.app",
  messagingSenderId: "1057587757925",
  appId: "1:1057587757925:web:cdd81d0b6245be3c80178c"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}