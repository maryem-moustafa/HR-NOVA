import { Navigate } from "react-router-dom";
import { getSession } from "../lib/auth.js";

export default function ProtectedRoute({ children }) {
  if (!getSession()) return <Navigate to="/login" replace />;
  return children;
}
