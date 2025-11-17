// firebase-config.js

// Config do seu app (veio do Firebase)
const firebaseConfig = {
  apiKey: "AIzaSyDfK4iOxfZa5EcBQ8Y8h7Sp3vGFYjyWaU",
  authDomain: "eagleslabz.firebaseapp.com",
  projectId: "eagleslabz",
  storageBucket: "eagleslabz.firebasestorage.app",
  messagingSenderId: "771599553758",
  appId: "1:771599553758:web:f73fe1f59a94baa18c9e4f"
};

// Inicializa o Firebase
firebase.initializeApp(firebaseConfig);

// Auth global (vamos usar em auth.js)
const auth = firebase.auth();
