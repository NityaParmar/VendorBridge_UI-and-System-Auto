import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyD3_Mg-Hznk9r0g6Ettuj6aV3rKRJQPy_U",
  authDomain: "vendorbridge-5e946.firebaseapp.com",
  projectId: "vendorbridge-5e946",
  storageBucket: "vendorbridge-5e946.firebasestorage.app",
  messagingSenderId: "554141161806",
  appId: "1:554141161806:web:37616020da59d474a0e61f",
  measurementId: "G-7HTY71HCY0"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

export { app, auth, googleProvider, githubProvider, analytics };
