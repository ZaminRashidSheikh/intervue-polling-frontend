import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";

export default function Polling() {
  const { roomId } = useParams();
  const location = useLocation();
  const studentName = sessionStorage.getItem("studentName") || "Anonymous";

  const [poll, setPoll] = useState(null);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [showResult, setShowResult] = useState(false);

  // Load poll from localStorage
  useEffect(() => {
    const localPoll = location.state?.poll || JSON.parse(localStorage.getItem(`poll-${roomId}`));
    if (localPoll) setPoll(localPoll);
  }, [roomId, location.state]);

  // Timer logic
  useEffect(() => {
    if (!submitted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setShowResult(true);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [submitted]);

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    console.log(`📩 ${studentName} submitted: ${poll.options[selected]}`);
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "auto" }}>
      <h2>📢 Live Poll Room: <strong>{roomId}</strong></h2>

      {poll ? (
        <>
          <h3>{poll.question}</h3>

          {!submitted ? (
            <>
              {poll.options.map((opt, idx) => (
                <div key={idx} style={{ marginBottom: "8px" }}>
                  <label>
                    <input
                      type="radio"
                      name="option"
                      checked={selected === idx}
                      onChange={() => setSelected(idx)}
                    />
                    {"  "}
                    {opt}
                  </label>
                </div>
              ))}
              <button onClick={handleSubmit} disabled={selected === null}>
                ✅ Submit Answer
              </button>
            </>
          ) : !showResult ? (
            <>
              <p>✅ Answer submitted! Waiting for results...</p>
              <p>⏳ Time Left: {timeLeft}s</p>
            </>
          ) : (
            <>
              <p>⏰ Time's up! Showing results...</p>
              <p>
                {selected === poll.correctIndex
                  ? "🎉 Your answer is correct!"
                  : "❌ Wrong answer!"}
              </p>
              <h4>✅ Correct Answer:</h4>
              <p>{poll.options[poll.correctIndex]}</p>
            </>
          )}
        </>
      ) : (
        <p>❌ No poll found for this Room ID</p>
      )}
    </div>
  );
}
