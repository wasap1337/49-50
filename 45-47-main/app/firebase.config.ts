import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD7Gc_xKCPFFihUlGWGYY9IBC6fnCd5UIY",
  authDomain: "restaurant-app-bbe89.firebaseapp.com",
  projectId: "restaurant-app-bbe89",
  storageBucket: "restaurant-app-bbe89.firebasestorage.app",
  messagingSenderId: "392035691106",
  appId: "1:392035691106:web:50621df5f3416693c0ff3b",
  measurementId: "G-KM2LMXZWD3",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export default app;