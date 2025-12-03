
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
l
  const firebaseConfig = {
    apiKey: "AIzaSyBBAfSaBhdynm4Vp8CQl26ogkbzCnXx0SA",
    authDomain: "firestore-6fe2f.firebaseapp.com",
    projectId: "firestore-6fe2f",
    storageBucket: "firestore-6fe2f.firebasestorage.app",
    messagingSenderId: "590673272326",
    appId: "1:590673272326:web:e82af1fe71baa959a2ad87",
    measurementId: "G-QFXDJL7MYR"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
