
// Import Firebase Authentication functions
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

// Import the Firebase Authentication instance
import { auth } from "../firebase";

// Import the function that creates a user profile in Firestore
import { createUserProfile } from "./userServices";

// defining the datatype required when creating a new account
type SignupProps = {
  name: string;
  email: string;
  password: string;
};

// Define the data required when logging in
type LoginProps = {
  email: string;
  password: string;
};

// Create a new account using Firebase Authentication
export const signup = async ({ name, email, password }: SignupProps) => {

  // Create a new Firebase Authentication account using email and password
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  // Save the user's name in their Firebase Authentication profile
  await updateProfile(userCredential.user, {
    displayName: name,
  });

  // Create the user's profile in the Firestore users collection
  await createUserProfile(userCredential.user);

  // Return the created user so other components can use their information
  return userCredential.user;
};

// Login an existing user using email and password
export const login = async ({ email, password }: LoginProps) => {

  // Check the entered credentials with Firebase Authentication
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  // Return the authenticated user
  return userCredential.user;
};

// Logout the currently logged-in user
export const logout = async () => {

  // Sign out the user from Firebase Authentication
  await signOut(auth);
};
