import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import BiodataForm from "./pages/BiodataForm";
import MyBiodata from "./pages/MyBiodata";
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/biodata-form"
          element={
            <ProtectedRoute>
              <BiodataForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-biodata"
          element={
            <ProtectedRoute>
              <MyBiodata />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route path="*" element={<div className="container mt-4">404 Not Found</div>} />
      </Routes>
    </>
  );
}