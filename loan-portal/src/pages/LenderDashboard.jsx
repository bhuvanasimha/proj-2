import Navbar from "../components/Navbar";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearUser, getUser } from "../utils/storage";

function LenderDashboard() {
  const navigate = useNavigate();
  const user = getUser();
  const [approvedLoans, setApprovedLoans] = useState([]);

  useEffect(() => {
    const fetchLoans = () => {
      const storedLoans = JSON.parse(localStorage.getItem("loans")) || [];
      setApprovedLoans(storedLoans.filter((loan) => loan.status === "Approved"));
    };

    fetchLoans();
    window.addEventListener("storage", fetchLoans);
    return () => window.removeEventListener("storage", fetchLoans);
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
        Welcome, {user?.name || "Lender"} 💰
      </h1>
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>
        Approved Loan Requests
      </h2>

      <div
        style={{
          background: "#1e293b",
          padding: "1rem",
          borderRadius: "12px",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        {approvedLoans.length === 0 ? (
          <p style={{ textAlign: "center" }}>
            No approved loans available right now.
          </p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {approvedLoans.map((loan) => (
              <li
                key={loan.id}
                style={{
                  background: "#334155",
                  marginBottom: "10px",
                  padding: "10px",
                  borderRadius: "6px",
                }}
              >
                <strong>Borrower:</strong> {loan.borrower} <br />
                <strong>Amount:</strong> ₹{loan.amount} <br />
                <strong>Purpose:</strong> {loan.purpose} <br />
                <strong>Duration:</strong> {loan.duration} months <br />
                <strong>Status:</strong>{" "}
                <span style={{ color: "lightgreen" }}>Approved</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ textAlign: "center", marginTop: "2rem" }}>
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

export default LenderDashboard;
