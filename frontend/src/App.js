import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import BookingPage from "./Pages/BookingPage";
import AdminDashboard from "./Pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      {/* Simple Navigation */}
      <nav style={{
        padding: "15px",
        background: "#333",
        color: "white",
        display: "flex",
        gap: "20px"
      }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>Booking Page</Link>
        <Link to="/admin" style={{ color: "white", textDecoration: "none" }}>Admin Dashboard</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<BookingPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
