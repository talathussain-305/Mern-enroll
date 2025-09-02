import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import EnrollmentForm from "./pages/EnrollmentForm.jsx";
import Home from "./pages/Home.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Default, open register first */}
        <Route path="/" element={<Navigate to="/register" replace />} />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/enroll" element={<EnrollmentForm />} />
          <Route path="/home" element={<Home />} />
          {/* Keep Home also on root after login, optional */}
          <Route path="/dashboard" element={<Home />} />
          <Route path="" element={<Home />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/register" replace />} />
      </Routes>
    </>
  );
};

export default App;
