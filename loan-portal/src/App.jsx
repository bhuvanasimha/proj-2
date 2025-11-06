import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AdminDashboard from "./pages/AdminDashboard";
import BorrowerDashboard from "./pages/BorrowerDashboard";
import LenderDashboard from "./pages/LenderDashboard";
import FinancialDashboard from "./pages/FinancialDashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/borrower" element={<BorrowerDashboard />} />
        <Route path="/lender" element={<LenderDashboard />} />
        <Route path="/finance" element={<FinancialDashboard />} />
        <Route
          path="*"
          element={
            <div
              style={{
                minHeight: "100vh",
                background: "#0f172a",
                color: "white",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <h1>🏦 Loan Portal</h1>
              <p>Choose your role:</p>
              <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                <a href="/admin" style={linkStyle}>Admin</a>
                <a href="/borrower" style={linkStyle}>Borrower</a>
                <a href="/lender" style={linkStyle}>Lender</a>
                <a href="/finance" style={linkStyle}>Finance</a>
              </div>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

const linkStyle = {
  background: "#38bdf8",
  color: "white",
  padding: "10px 16px",
  borderRadius: "8px",
  textDecoration: "none",
};

export default App;
