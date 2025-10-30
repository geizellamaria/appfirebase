// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCCPJi5mwlz9EfazETQ3-OaQj4IpTsnunM",
  authDomain: "atvd10-f2699.firebaseapp.com",
  projectId: "atvd10-f2699",
  storageBucket: "atvd10-f2699.firebasestorage.app",
  messagingSenderId: "824741153599",
  appId: "1:824741153599:web:bd5ca9690a069f7742618a",
  measurementId: "G-4N6C6079MM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app); 