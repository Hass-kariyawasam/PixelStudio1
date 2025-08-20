// Firebase configuration - replace with your actual Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyBF4Gk9lZoIlRT7RlngTHzgbvvz2w-8ih4",
  authDomain: "pixelstudiolk12.firebaseapp.com",
  databaseURL: "https://pixelstudiolk12-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "pixelstudiolk12",
  storageBucket: "pixelstudiolk12.firebasestorage.app",
  messagingSenderId: "950593366302",
  appId: "1:950593366302:web:6ea664358e9a7a174cc10f"
};

// Initialize Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-app.js";
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-storage.js";

const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

// Export services for use in other files
window.firebaseDB = db;
window.firebaseAuth = auth;
window.firebaseStorage = storage;

// Console log to confirm initialization
console.log("Firebase initialized successfully");

// For demonstration purposes, we're attaching Firebase to the window object
// In a production environment, you might want to use a more secure approach
window.firebase = { auth, firestore: () => db, storage: () => storage };