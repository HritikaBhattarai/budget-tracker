//here oulet is used as it tells react router where to display the matching page after auth check passes as the dashboard has several nested pages
import { Navigate, Outlet } from "react-router-dom";

// importing authentication context to check the logged-in user
import { useAuth } from "../context/AuthContext";

// protected routes that needs authentication
function ProtectedRoute() {
    
    // get the current user and loading status from authcontext
    const { user, loading } = useAuth();

    // wait until firebase finishes checking authentication
    if (loading) {
        return <p className="p-6 text-center">Checking authentication...</p>;
    }

    // redirects the user to login if not authenticated
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    // display the requested child route if the user is logged in
    return <Outlet />;
}

export default ProtectedRoute;