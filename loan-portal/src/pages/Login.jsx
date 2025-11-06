import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getUser } from "../utils/storage";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const storedUser = getUser();

    if (!storedUser) {
      alert("No user found. Please register first.");
      return;
    }

    if (storedUser.email === email && storedUser.password === password) {
      alert(`Welcome back, ${storedUser.role}!`);
      if (storedUser.role === "admin") navigate("/admin");
      else if (storedUser.role === "lender") navigate("/lender");
      else if (storedUser.role === "borrower") navigate("/borrower");
      else if (storedUser.role === "financial") navigate("/financial");
    } else {
      alert("Invalid credentials. Try again!");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
        color: "#fff",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#1e293b",
          padding: "2rem",
          borderRadius: "12px",
          width: "350px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>Login</h2>

        <div style={{ marginBottom: "1rem" }}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "0.5rem",
              borderRadius: "6px",
              border: "none",
              marginTop: "4px",
            }}
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "0.5rem",
              borderRadius: "6px",
              border: "none",
              marginTop: "4px",
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "0.6rem",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginTop: "0.5rem",
          }}
        >
          Login
        </button>

        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          Don’t have an account?{" "}
          <Link to="/register" style={{ color: "#38bdf8" }}>
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
