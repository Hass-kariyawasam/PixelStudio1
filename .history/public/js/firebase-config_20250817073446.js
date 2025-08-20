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
firebase.initializeApp(firebaseConfig);

// Initialize Firebase services
const db = firebase.firestore();
const auth = firebase.auth();
const storage = firebase.storage();

// Export services for use in other files
window.firebaseDB = db;
window.firebaseAuth = auth;
window.firebaseStorage = storage;

// Console log to confirm initialization
console.log("Firebase initialized successfully");

// For demonstration purposes, we're attaching Firebase to the window object
// In a production environment, you might want to use a more secure approach
window.firebase = firebase;