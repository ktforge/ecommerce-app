import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/auth.js";

// wraps pages that need a login, everyone else gets sent to /login
function ProtectedRoute() {
  const { user, checking } = useAuth();
  const location = useLocation();

  // wait for /auth/me, or a refresh would kick out people who are logged in
  if (checking) return null;

  if (!user) {
    // remembers where they were going so login can send them back
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
