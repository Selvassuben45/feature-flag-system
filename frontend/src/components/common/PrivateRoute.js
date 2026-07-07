import { Navigate } from "react-router-dom";

function PrivateRoute({ children, role }) {
  // -------------------------
  // Get Token
  // -------------------------
  const token = localStorage.getItem("token");

  // -------------------------
  // Get User
  // -------------------------
  const user = JSON.parse(localStorage.getItem("user"));

  // -------------------------
  // Token or User Missing
  // -------------------------
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // -------------------------
  // Role Validation
  // -------------------------
  if (user.role !== role) {
    return <Navigate to="/login" replace />;
  }

  // -------------------------
  // Allow Access
  // -------------------------
  return children;
}

export default PrivateRoute;
