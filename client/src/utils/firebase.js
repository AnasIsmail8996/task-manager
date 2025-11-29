
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_APP_FIREBASE_API_KEY,
  authDomain: "post-app-89749.firebaseapp.com",
  projectId: "post-app-89749",
  storageBucket: "post-app-89749.appspot.com",
  messagingSenderId: "1091255567008",
  appId: "1:1091255567008:web:8250b2515eb7a3d7297fc5"
};

const app = initializeApp(firebaseConfig);

export {app}