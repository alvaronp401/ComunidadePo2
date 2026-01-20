import { useAuth } from "react-oidc-context";
import { Navigate, Outlet } from "react-router-dom";
import { PageLoader } from "../ui/PageLoader";

interface ProtectedRouteProps {
    allowedRoles?: string[];
}

export function ProtectedRoute({ allowedRoles = [] }: ProtectedRouteProps) {
    const auth = useAuth();

    if (auth.isLoading) {
        return <PageLoader />;
    }

    if (!auth.isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    // If no specific roles are required, just being authenticated is enough
    if (allowedRoles.length === 0) {
        return <Outlet />;
    }

    // Check for roles in access_token
    let hasAccess = false;
    if (auth.user?.access_token) {
        try {
            const payload = JSON.parse(atob(auth.user.access_token.split('.')[1]));
            const userRoles = payload.realm_access?.roles || [];
            // Check if user has AT LEAST ONE of the allowed roles
            hasAccess = allowedRoles.some(role => userRoles.includes(role));

            // Allow admin to access everything
            if (userRoles.includes("admin")) {
                hasAccess = true;
            }
        } catch (e) {
            console.error("Failed to parse token", e);
        }
    }

    if (!hasAccess) {
        // User is logged in but doesn't have the right role. 
        // Redirect to dashboard (or a specific "Access Denied" / Sales page)
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}
