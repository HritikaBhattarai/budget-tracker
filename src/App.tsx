import { BrowserRouter } from "react-router-dom";

// import auth provider
import { AuthProvider } from "./context/AuthContext";

// import application routes
import AppRoutes from "./routes/AppRoutes";

function App(){
  return (
    <BrowserRouter>
    <AuthProvider>{/* make auth available throughout the application */}

      <AppRoutes/>{/* display all application routes */}

    </AuthProvider>
    </BrowserRouter>
  );
}

export default App;