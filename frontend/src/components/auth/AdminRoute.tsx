import { useAuth } from "react-oidc-context";
import { Navigate, Outlet } from "react-router-dom";
import { PageLoader } from "../ui/PageLoader";

export function AdminRoute() {
    const auth = useAuth();

    if (auth.isLoading) {
        return <PageLoader />;
    }

    if (!auth.isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    // Check for 'admin' role in access_token
    let isAdmin = false;
    if (auth.user?.access_token) {
        try {
            const payload = JSON.parse(atob(auth.user.access_token.split('.')[1]));
            const roles = payload.realm_access?.roles || [];
            isAdmin = roles.includes("admin");
        } catch (e) {
            console.error("Failed to parse token", e);
        }
    }

    if (!isAdmin) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}
