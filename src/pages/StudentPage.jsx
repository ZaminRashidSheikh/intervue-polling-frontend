// src/pages/StudentPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StudentPage() {
  const [name, setName] = useState("");
  const [roomId, setRoomId] = useState("");
  const navigate = useNavigate();

  const handleJoin = () => {
    if (!name || !roomId) return;
    sessionStorage.setItem("studentName", name);
    navigate(`/room/${roomId}`, { state: { isStudent: true } });
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "auto" }}>
      <h2>🎓 Join Poll as Student</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
      />

      <input
        type="text"
        placeholder="Enter Room ID"
        value={roomId}
        onChange={(e) => setRoomId(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
      />

      <button onClick={handleJoin} disabled={!name || !roomId}>
        🚪 Join Poll
      </button>
    </div>
  );
}
