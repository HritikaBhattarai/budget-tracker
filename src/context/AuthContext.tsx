
import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

// Import Firebase User type
import type { User } from "firebase/auth";

// Import function to check the user's login status
import { onAuthStateChanged } from "firebase/auth";

// Import Firebase authentication instance
import { auth } from "../firebase";

// Define the data stored in authentication context
type AuthContextType = {
  user: User | null;
  loading: boolean;
};

// Create authentication context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// AuthProvider makes user information available throughout the app
export const AuthProvider = ({ children }: { children: ReactNode }) => {

  // Store the currently logged-in user
  const [user, setUser] = useState<User | null>(null);

  // Check if Firebase is still checking the login status
  const [loading, setLoading] = useState(true);

  // Check authentication status when the app loads
  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {

      // Update user information whenever login status changes
      setUser(currentUser);

      // Firebase has finished checking authentication
      setLoading(false);
    });

    // Stop listening when the component is removed
    return () => unsubscribe();

  }, []);

  return (
    // Share user and loading information with child components
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to access authentication information
export const useAuth = () => {
  const context = useContext(AuthContext);

  // Check whether the hook is used inside AuthProvider
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
