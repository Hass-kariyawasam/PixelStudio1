// Firebase configuration - replace with your actual Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyD_example_api_key_1234567890",
  authDomain: "pixelstudio-example.firebaseapp.com",
  projectId: "pixelstudio-example",
  storageBucket: "pixelstudio-example.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:example_app_id_1234567890",
  measurementId: "G-EXAMPLE123"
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