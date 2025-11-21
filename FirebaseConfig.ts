// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from "firebase/firestore";
import { getStorage } from 'firebase/storage';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBHUy2Ct6F6pt1q-XM_wbhQHsR0MiuyrJ0",
  authDomain: "mobile-app-final-6f006.firebaseapp.com",
  projectId: "mobile-app-final-6f006",
  storageBucket: "mobile-app-final-6f006.firebasestorage.app",
  messagingSenderId: "468507460277",
  appId: "1:468507460277:web:0768060e9a096ccee934fc"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export const db = getFirestore(app);
export const storage = getStorage(app);