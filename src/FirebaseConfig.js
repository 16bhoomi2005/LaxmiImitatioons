import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set, get, update, onValue } from 'firebase/database';

// Firebase configuration
const firebaseConfig = {
  // Using the provided Firebase Realtime Database URL
  databaseURL: "https://laxmiimititations-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database, ref, set, get, update, onValue };