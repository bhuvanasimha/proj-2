import Navbar from "../components/Navbar";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearUser, getUser } from "../utils/storage";

function FinancialDashboard() {
  const navigate = useNavigate();
  const user = getUser();
  const [stats, setStats] = useState({
    total: 0,
    approved: 0,
    rejected: 0,
    pending: 0,
  });

  useEffect(() => {
    const calculateStats = () => {
      const storedLoans = JSON.parse(localStorage.getItem("loans")) || [];
      const total = storedLoans.length;
      const approved = storedLoans.filter((l) => l.status === "Approved").length;
      const rejected = storedLoans.filter((l) => l.status === "Rejected").length;
      const pending = storedLoans.filter((l) => l.status === "Pending").length;
      setStats({ total, approved, rejected, pending });
    };

    calculateStats();
    window.addEventListener("storage", calculateStats);
    return () => window.removeEventListener("storage", calculateStats);
  }, []);

  const handleLogout = () => {
    clearUser();
    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "#fff",
        padding: "2rem",
      }}
    >
      <Navbar />

      <h1 style={{ textAlign: "center" }}>
        Welcome, {user?.name || "Financial Officer"} 📊
      </h1>
      <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>
        Financial Overview
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1.5rem",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "1.5rem",
            borderRadius: "12px",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
          }}
        >
          <h3>Total Loans</h3>
          <p style={{ fontSize: "2rem", color: "#38bdf8" }}>{stats.total}</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "1.5rem",
            borderRadius: "12px",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
          }}
        >
          <h3>Approved Loans</h3>
          <p style={{ fontSize: "2rem", color: "lightgreen" }}>{stats.approved}</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "1.5rem",
            borderRadius: "12px",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
          }}
        >
          <h3>Rejected Loans</h3>
          <p style={{ fontSize: "2rem", color: "salmon" }}>{stats.rejected}</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "1.5rem",
            borderRadius: "12px",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
          }}
        >
          <h3>Pending Loans</h3>
          <p style={{ fontSize: "2rem", color: "orange" }}>{stats.pending}</p>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: "3rem" }}>
        <button
          onClick={handleLogout}
          style={{
            padding: "10px 20px",
            background: "#ef4444",
            border: "none",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default FinancialDashboard;
