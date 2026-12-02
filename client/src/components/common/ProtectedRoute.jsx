import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, requiredRole }) {
    const token = localStorage.getItem("token");
    let user = null;

    try {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            user = JSON.parse(storedUser);
        }
    } catch (err) {
        console.error("Failed to parse user from localStorage:", err);
    }

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRole && user?.role !== requiredRole) {
        return <Navigate to="/user-dashboard" replace />;
    }

    return children;
}

export default ProtectedRoute;
