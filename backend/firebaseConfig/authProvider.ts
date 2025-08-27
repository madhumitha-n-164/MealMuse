// src/services/authProvider.ts
import { auth } from './firebaseConfig'; // Adjust import path as needed
import { onAuthStateChanged, User } from 'firebase/auth';

let authInitialized = false;
let currentUser: User | null = null;

// Initialize auth and track ready state
const initializeAuth = () => {
  return new Promise<void>((resolve) => {
    if (authInitialized) {
      resolve();
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      currentUser = user;
      authInitialized = true;
      unsubscribe();
      resolve();
    });
  });
};

// Get current user (waits for initialization if needed)
export const getCurrentUser = async (): Promise<User | null> => {
  if (!authInitialized) {
    await initializeAuth();
  }
  return currentUser;
};

// Check auth initialization status
export const isAuthInitialized = (): boolean => authInitialized;

// Wait for auth to initialize
export const waitForAuth = (): Promise<void> => {
  return initializeAuth();
};