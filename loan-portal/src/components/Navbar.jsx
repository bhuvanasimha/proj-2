import React from "react";
import { useNavigate } from "react-router-dom";
import { clearUser, getUser } from "../utils/storage";

function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    clearUser();
    navigate("/");
  };

  return (
    <nav
      style={{
        background: "#1e293b",
        color: "white",
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
      }}
    >
      <h2 style={{ margin: 0, color: "#38bdf8" }}>💸 Loan Portal</h2>

      <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
        <span>
          Role:{" "}
          <strong style={{ color: "#94a3b8", textTransform: "capitalize" }}>
            {user?.role || "User"}
          </strong>
        </span>

        <button
          onClick={handleLogout}
          style={{
            background: "#ef4444",
            border: "none",
            color: "white",
            padding: "8px 16px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
