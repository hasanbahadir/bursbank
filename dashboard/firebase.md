```tsx
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBuBrko66b0IFkYd94MYT9pFQdNxjTlX1Y",
  authDomain: "bursbank-d5d07.firebaseapp.com",
  projectId: "bursbank-d5d07",
  storageBucket: "bursbank-d5d07.firebasestorage.app",
  messagingSenderId: "561782205241",
  appId: "1:561782205241:web:f5e7d50bb4e23d283216e8",
  measurementId: "G-7NNMMXRD5M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
```