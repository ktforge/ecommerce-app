import { createContext, useContext } from "react";

// holds the logged in user so any component can read it
export const AuthContext = createContext(null);

// shortcut so components write useAuth() instead of useContext(AuthContext)
export function useAuth() {
  return useContext(AuthContext);
}
