import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAGnZUqPt0CQgHZXVdnCgQrKS9u4CnO_U0",
  authDomain: "marketicraft-demo.firebaseapp.com",
  projectId: "marketicraft-demo",
  storageBucket: "marketicraft-demo.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdefghijklmnopqrstuv"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export default app;