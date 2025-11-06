import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { clearUser, getUser } from "../utils/storage";

function AdminDashboard() {
  const navigate = useNavigate();
  const user = getUser();
  const [loans, setLoans] = useState([]);

  // Load and auto-refresh loan data
  useEffect(() => {
    const fetchLoans = () => {
      const storedLoans = JSON.parse(localStorage.getItem("loans")) || [];
      setLoans(storedLoans);
    };

    fetchLoans();
    window.addEventListener("storage", fetchLoans);
    return () => window.removeEventListener("storage", fetchLoans);
  }, []);

  // Update loan status
  const updateLoanStatus = (id, newStatus) => {
    const updatedLoans = loans.map((loan) =>
      loan.id === id ? { ...loan, status: newStatus } : loan
    );
    setLoans(updatedLoans);
    localStorage.setItem("loans", JSON.stringify(updatedLoans));

    // 🔥 Trigger refresh on all dashboards
    window.dispatchEvent(new Event("storage"));
  };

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
        Welcome, {user?.name || "Admin"} 🛠️
      </h1>
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>
        Loan Approval Dashboard
      </h2>

      <div
        style={{
          background: "#1e293b",
          padding: "1rem",
          borderRadius: "12px",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {loans.length === 0 ? (
          <p style={{ textAlign: "center" }}>No loan requests found.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {loans.map((loan) => (
              <li
                key={loan.id}
                style={{
                  background: "#334155",
                  marginBottom: "10px",
                  padding: "10px",
                  borderRadius: "8px",
                }}
              >
                <strong>Borrower:</strong> {loan.borrower} <br />
                <strong>Amount:</strong> ₹{loan.amount} <br />
                <strong>Purpose:</strong> {loan.purpose} <br />
                <strong>Duration:</strong> {loan.duration} months <br />
                <strong>Status:</strong>{" "}
                <span
                  style={{
                    color:
                      loan.status === "Approved"
                        ? "lightgreen"
                        : loan.status === "Rejected"
                        ? "salmon"
                        : "orange",
                  }}
                >
                  {loan.status}
                </span>
                <br />
                {loan.status === "Pending" && (
                  <div style={{ marginTop: "10px" }}>
                    <button
                      onClick={() => updateLoanStatus(loan.id, "Approved")}
                      style={{
                        padding: "6px 12px",
                        marginRight: "10px",
                        background: "#22c55e",
                        border: "none",
                        borderRadius: "6px",
                        color: "white",
                        cursor: "pointer",
                      }}
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => updateLoanStatus(loan.id, "Rejected")}
                      style={{
                        padding: "6px 12px",
                        background: "#ef4444",
                        border: "none",
                        borderRadius: "6px",
                        color: "white",
                        cursor: "pointer",
                      }}
                    >
                      Reject
                    </button>
                  </div>
                )}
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

export default AdminDashboard;
