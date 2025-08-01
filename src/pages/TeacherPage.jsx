import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

export default function TeacherPage() {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [correctIndex, setCorrectIndex] = useState(null);
  const navigate = useNavigate();

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleAddOption = () => {
    if (options.length < 5) {
      setOptions([...options, ""]);
    }
  };

  const handleSubmit = () => {
    const roomId = uuidv4();
    const poll = {
      question,
      options,
      correctIndex,
      roomId,
    };

    console.log("🔐 Saving Poll:", poll);
    localStorage.setItem(`poll-${roomId}`, JSON.stringify(poll));
    navigate(`/room/${roomId}`, { state: { poll } });
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "auto" }}>
      <h2>Create a New Poll</h2>

      <input
        type="text"
        placeholder="Enter your question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
      />

      {options.map((opt, index) => (
        <div key={index} style={{ display: "flex", alignItems: "center", marginBottom: "5px" }}>
          <input
            type="radio"
            name="correct"
            checked={correctIndex === index}
            onChange={() => setCorrectIndex(index)}
          />
          <input
            type="text"
            placeholder={`Option ${index + 1}`}
            value={opt}
            onChange={(e) => handleOptionChange(index, e.target.value)}
            style={{ width: "100%", padding: "8px", marginLeft: "10px" }}
          />
        </div>
      ))}

      <button onClick={handleAddOption} style={{ marginTop: "10px" }}>
        ➕ Add Option
      </button>

      <br />
      <button
        onClick={handleSubmit}
        disabled={!question || options.some((opt) => opt.trim() === "") || correctIndex === null}
        style={{ marginTop: "20px" }}
      >
        🚀 Launch Poll
      </button>
    </div>
  );
}
