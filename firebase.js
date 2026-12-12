const firebaseConfig = {
  apiKey: "AIzaSyBdch3MMnpLo4me9DqyK3s-8BwL0zAMQOM",
  authDomain: "mulberry-a0bfd.firebaseapp.com",
  projectId: "mulberry-a0bfd",
  storageBucket: "mulberry-a0bfd.firebasestorage.app",
  messagingSenderId: "712690886357",
  appId: "1:712690886357:web:4d470a58e8ef7393d1a45c",
  measurementId: "G-YX0M0590KV"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const googleProvider = new firebase.auth.GoogleAuthProvider();
