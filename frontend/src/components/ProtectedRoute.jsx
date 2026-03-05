import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function ProtectedRoute({ children }) {

  const { token } = useContext(AuthContext);

  // If user is not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If logged in allow access
  return children;
}

export default ProtectedRoute;