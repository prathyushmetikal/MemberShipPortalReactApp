import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/" />;

  const payload = JSON.parse(atob(token.split(".")[1]));
  const groups = payload["cognito:groups"];

  if (!groups || !groups.includes("MembershipAdmin")) {
    return <Navigate to="/dashboard" />;
  }

  return children;
}

export default AdminRoute; // ✅ Make sure this line exists
