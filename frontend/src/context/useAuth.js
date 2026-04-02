import { useContext } from "react";
import AuthContext from "./AuthContext.jsx";

// Custom hook to consume AuthContext
export function useAuth() {
  return useContext(AuthContext);
}