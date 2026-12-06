// Importing React and the function used to render the application.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Importing the main App component and global CSS file.
import App from "./App";
import "./index.css";

// Getting the root element and rendering the application inside it.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);