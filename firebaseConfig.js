// firebaseConfig.js
import { initializeApp,getApps } from 'firebase/app';
import { getDatabase } from 'firebase/database';


const firebaseConfig = {
  //This is private
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Realtime Database and export it so App.js can use it
export const db = getDatabase(app);