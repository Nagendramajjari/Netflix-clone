// Import necessary Firebase modules
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
import { 
  getFirestore, 
  addDoc, 
  collection 
} from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
import { toast } from "react-toastify";

// ✅ Your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAdIRGsohnBtcdnPIUZ8YTTJbnWKkQ-thY",
  authDomain: "netflix-clone-e2985.firebaseapp.com",
  projectId: "netflix-clone-e2985",
  storageBucket: "netflix-clone-e2985.appspot.com",  // ✅ fixed `.app` to `.appspot.com`
  messagingSenderId: "869023015603",
  appId: "1:869023015603:web:89a5b7ce2583abae2c06c6",
  measurementId: "G-SP3H43VWZ2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

// Sign up function
const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
  } catch (error) {
    console.error("Signup Error:", error);
    // alert(error.message);
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }
};

// Login function
const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.error("Login Error:", error);
    // alert(error.message);
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }
};

// Logout function
const logout = () => {
  signOut(auth);
};

export { auth, db, login, signup, logout };
