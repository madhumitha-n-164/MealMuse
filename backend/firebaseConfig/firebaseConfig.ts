import { initializeApp } from 'firebase/app';
import { initializeAuth, browserLocalPersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyDgWoL15jCsNr4bbOxUFE-g0ds7-QI52s0",
  authDomain: "mealmuse-b35ac.firebaseapp.com",
  projectId: "mealmuse-b35ac",
  storageBucket: "mealmuse-b35ac.appspot.com",
  messagingSenderId: "646350131884",
  appId: "1:646350131884:web:e5cac8b9911af502124509",
  measurementId: "G-45WYLLJ7R4"
};

// Create custom persistence
const reactNativePersistence = {
  ...browserLocalPersistence,
  _getItem: async (key: string) => {
    return AsyncStorage.getItem(key);
  },
  _setItem: async (key: string, value: string) => {
    return AsyncStorage.setItem(key, value);
  },
  _removeItem: async (key: string) => {
    return AsyncStorage.removeItem(key);
  }
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with custom persistence
const auth = initializeAuth(app, {
  persistence: reactNativePersistence
});

export { auth, app };