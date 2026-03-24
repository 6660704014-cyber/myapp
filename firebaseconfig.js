// src/firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBs9MbY95BwAXtoYrHSN-5hZZmb_ZM6tsI",
  authDomain: "banplae-16ba0.firebaseapp.com",
  projectId: "banplae-16ba0",
  storageBucket: "banplae-16ba0.firebasestorage.app",
  messagingSenderId: "584182111576",
  appId: "1:584182111576:web:1b50da0e146dbe9e85592d",
  measurementId: "G-S6HX6R8PEB"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);