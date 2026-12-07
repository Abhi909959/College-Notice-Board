import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Notice from "./pages/Notice";
import AdminDashboard from "./pages/AdminDashboard";
import Navbar from "./components/Navbar";
import NoticeDetails from "./pages/NoticeDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import StudentAuth from "./pages/StudentAuth";
import AdminLogin from "./pages/AdminLogin";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        {/* ✅ Admin Login */}
        <Route path="/login" element={<AdminLogin />} />

        {/* ✅ Student Login (ONLY for notices) */}
        <Route path="/student-login" element={<StudentAuth />} />

        {/* ✅ Notices (Student Protected) */}
        <Route
          path="/notices"
          element={
            <ProtectedRoute role="student">
              <Notice />
            </ProtectedRoute>
          }
        />

        {/* Notice Details */}
        <Route
          path="/notice/:id"
          element={
            <ProtectedRoute role="student">
              <NoticeDetails />
            </ProtectedRoute>
          }
        />

        {/* Home optional */}
        {/* <Route
          path="/"
          element={
            <ProtectedRoute role="student">
              <Home />
            </ProtectedRoute>
          }
        /> */}

{/* Public Home Page */}
<Route path="/" element={<Home />} />

        {/* ✅ Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;