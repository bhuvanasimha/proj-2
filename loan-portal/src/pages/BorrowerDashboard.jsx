import Navbar from "../components/Navbar";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, clearUser } from "../utils/storage";

function BorrowerDashboard() {
  const navigate = useNavigate();
  const user = getUser();
  const [loan, setLoan] = useState({
    amount: "",
    purpose: "",
    duration: "",
  });

  const handleChange = (e) => {
    setLoan({ ...loan, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!loan.amount || !loan.purpose || !loan.duration) {
      alert("Please fill out all fields");
      return;
    }

    const loans = JSON.parse(localStorage.getItem("loans")) || [];
    const newLoan = {
      id: Date.now(),
      borrower: user?.name || "Borrower",
      ...loan,
      status: "Pending",
    };

    loans.push(newLoan);
    localStorage.setItem("loans", JSON.stringify(loans));
    alert("Loan application submitted!");
    setLoan({ amount: "", purpose: "", duration: "" });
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
        Welcome, {user?.name || "Borrower"} 🧾
      </h1>
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>
        Borrower Dashboard
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "#1e293b",
          maxWidth: "500px",
          margin: "0 auto",
          padding: "2rem",
          borderRadius: "12px",
        }}
      >
        <label>Loan Amount (₹)</label>
        <input
          type="number"
          name="amount"
          value={loan.amount}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "1rem",
            borderRadius: "6px",
            border: "none",
          }}
        />

        <label>Purpose</label>
        <input
          type="text"
          name="purpose"
          value={loan.purpose}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "1rem",
            borderRadius: "6px",
            border: "none",
          }}
        />

        <label>Duration (months)</label>
        <input
          type="number"
          name="duration"
          value={loan.duration}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "1rem",
            borderRadius: "6px",
            border: "none",
          }}
        />

        <button
          type="submit"
          style={{
            background: "#38bdf8",
            border: "none",
            padding: "10px 20px",
            color: "white",
            borderRadius: "8px",
            cursor: "pointer",
            width: "100%",
          }}
        >
          Submit Application
        </button>
      </form>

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

export default BorrowerDashboard;
