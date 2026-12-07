import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {

  if (role === "student") {
    const student = localStorage.getItem("student");
    if (!student) return <Navigate to="/student-login" />;
  }

  if (role === "admin") {
    const admin = localStorage.getItem("admin");
    if (!admin) return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;