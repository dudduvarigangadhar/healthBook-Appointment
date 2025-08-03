import React from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import DoctorList from "./components/DoctorList.jsx";
import DoctorProfile from "./components/DoctorProfile.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <header className="site-header">
        <div className="container">
          <Link to="/" className="logo">
            HealthBook
          </Link>
        </div>
      </header>
      <main className="container main-container">
        <Routes>
          <Route path="/" element={<DoctorList />} />
          <Route path="/doctor/:id" element={<DoctorProfile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container">
          © {new Date().getFullYear()} Healthcare Appointment System
        </div>
      </footer>
    </BrowserRouter>
  );
}
