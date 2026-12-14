
// Import Firestore functions to create, save and retrieve user documents
import {
  doc,
  setDoc,
  serverTimestamp,
  getDoc,
} from "firebase/firestore";

// Import the Firebase User type for TypeScript
import type { User } from "firebase/auth";

// Import the Firestore database instance
import { db } from "../firebase";

// Create a user document in the Firestore users collection
export const createUserProfile = async (user: User) => {

  // Create a document using the user's unique Firebase UID
  await setDoc(doc(db, "users", user.uid), {

    // Save the user's display name
    name: user.displayName,

    // Save the user's email address
    email: user.email,

    // Save the date and time when the profile is created
    createdAt: serverTimestamp(),
  });
};

// Get a user's profile using their Firebase UID
export const getUserProfile = async (uid: string) => {

  // Retrieve the user's document from the Firestore users collection
  const snapshot = await getDoc(doc(db, "users", uid));

  // Check whether the requested user document exists
  if (!snapshot.exists()) {

    // Return null if the user profile does not exist
    return null;
  }

  // Return the user's stored profile information
  return snapshot.data();
};
