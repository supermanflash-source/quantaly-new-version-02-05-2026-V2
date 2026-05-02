
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC5v_O-fA4oT3xGXAuIpLLcoV57Q24E3Hc",
  authDomain: "quantaly-your-ai-9184421-c5f83.firebaseapp.com",
  projectId: "quantaly-your-ai-9184421-c5f83",
  storageBucket: "quantaly-your-ai-9184421-c5f83.firebasestorage.app",
  messagingSenderId: "367611788540",
  appId: "1:367611788540:web:012cddef53a2ff8e79ab79"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, db, googleProvider };
