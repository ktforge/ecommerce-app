import { useEffect, useState } from "react";
import { apiFetch } from "../api.js";
import { AuthContext } from "./auth.js";

function AuthProvider({ children }) {
  // null means logged out
  const [user, setUser] = useState(null);
  // true until the first /auth/me check comes back
  const [checking, setChecking] = useState(true);

  // runs once when the app loads, including right after github sends people back
  useEffect(() => {
    apiFetch("/auth/me")
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  // api.js fires "unauthorized" on any 401, so drop the user and let ProtectedRoute send them to log in
  useEffect(() => {
    const handleUnauthorized = () => setUser(null);
    window.addEventListener("unauthorized", handleUnauthorized);
    return () => window.removeEventListener("unauthorized", handleUnauthorized);
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, checking }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
