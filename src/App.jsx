import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Notice from "./pages/Notice";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import Navbar from "./components/Navbar";
import NoticeDetails from "./pages/NoticeDetails";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/notices" element={<Notice />} />
        <Route path ="/notice/:id" element={<NoticeDetails/>}/>
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<ProtectedRoute> <AdminDashboard />
        </ProtectedRoute> } />
      </Routes>

    </BrowserRouter>
  );
}

export default App;