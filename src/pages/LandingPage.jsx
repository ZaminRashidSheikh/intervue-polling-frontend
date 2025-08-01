import React from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{
      textAlign: "center",
      marginTop: "5rem",
      padding: "2rem"
    }}>
      <h1>📊 Welcome to Live Polling System</h1>
      <p>Select your role to continue</p>

      <button
        onClick={() => navigate("/teacher")}
        style={{
          margin: "1rem",
          padding: "1rem 2rem",
          fontSize: "1.2rem",
          cursor: "pointer"
        }}
      >
        👨‍🏫 I'm a Teacher
      </button>

      <button
        onClick={() => navigate("/student")}
        style={{
          margin: "1rem",
          padding: "1rem 2rem",
          fontSize: "1.2rem",
          cursor: "pointer"
        }}
      >
        🎓 I'm a Student
      </button>
    </div>
  );
}
