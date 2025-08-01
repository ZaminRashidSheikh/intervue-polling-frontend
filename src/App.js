import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import TeacherPage from "./pages/TeacherPage";
import StudentPage from "./pages/StudentPage";
import PollingRoom from "./pages/PollingRoom";
import LandingPage from "./pages/LandingPage"; // ✅ Add this import

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />  {/* ✅ Show landing first */}
        <Route path="/teacher" element={<TeacherPage />} />
        <Route path="/student" element={<StudentPage />} />
        <Route path="/room/:roomId" element={<PollingRoom />} />
        <Route path="*" element={<Navigate to="/" />} /> {/* optional: 404 fallback */}
      </Routes>
    </Router>
  );
}

export default App;
