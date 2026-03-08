/**
 * Firebase Configuration & Initialization
 */
const firebaseConfig = {
    apiKey: "AIzaSyD4bw7cEN_kMfioFV4N-7nymo7lickuqZE",
    authDomain: "portfolio-database-bff15.firebaseapp.com",
    projectId: "portfolio-database-bff15",
    storageBucket: "portfolio-database-bff15.firebasestorage.app",
    messagingSenderId: "361134171384",
    appId: "1:361134171384:web:491e0f04f4d1e66247070d",
    measurementId: "G-F1W527BPFD"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firestore
const db = firebase.firestore();
