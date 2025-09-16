import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBuBrko66b0IFkYd94MYT9pFQdNxjTlX1Y",
  authDomain: "bursbank-d5d07.firebaseapp.com",
  projectId: "bursbank-d5d07",
  storageBucket: "bursbank-d5d07.firebasestorage.app",
  messagingSenderId: "561782205241",
  appId: "1:561782205241:web:e2ba1bd7230688153216e8",
  measurementId: "G-9ZCSPL31WW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);

export default app;