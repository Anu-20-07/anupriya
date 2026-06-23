import React, { useState } from "react";

function App() {
  const [resume, setResume] = useState({
    name: "",
    email: "",
    education: "",
    skills: "",
    project: "",
    objective: ""
  });

  const [aiSuggestion, setAiSuggestion] = useState("");

  const handleChange = (e) => {
    setResume({ ...resume, [e.target.name]: e.target.value });
  };

  // Fake AI Improvement
  const generateAI = () => {
    let suggestion = `
Professional Resume Summary:
${resume.name} is a motivated candidate with knowledge in ${resume.skills}.
Completed project: ${resume.project}.
Seeking opportunities to apply skills and grow in technology field.
    `;
    setAiSuggestion(suggestion);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #8EC5FC, #E0C3FC)",
        padding: "30px",
        fontFamily: "Arial"
      }}
    >
      <h1 style={{ textAlign: "center", color: "white" }}>
        🤖 AI Resume Builder
      </h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <input
          name="name"
          placeholder="Enter Name"
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="education"
          placeholder="Education"
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="skills"
          placeholder="Skills"
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="project"
          placeholder="Project"
          onChange={handleChange}
          style={inputStyle}
        />

        <textarea
          name="objective"
          placeholder="Career Objective"
          onChange={handleChange}
          style={{
            ...inputStyle,
            height: "80px"
          }}
        />

        <br />

        <button
          onClick={generateAI}
          style={{
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Generate AI Resume
        </button>
      </div>

      <h2 style={{ color: "white" }}>📄 Resume Preview</h2>

      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px"
        }}
      >
        <h3>{resume.name}</h3>
        <p><b>Email:</b> {resume.email}</p>
        <p><b>Education:</b> {resume.education}</p>
        <p><b>Skills:</b> {resume.skills}</p>
        <p><b>Project:</b> {resume.project}</p>
        <p><b>Objective:</b> {resume.objective}</p>
      </div>

      <h2 style={{ color: "white", marginTop: "20px" }}>
        🤖 AI Suggestion
      </h2>

      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px"
        }}
      >
        {aiSuggestion ? (
          <p>{aiSuggestion}</p>
        ) : (
          <p>Click Generate AI Resume</p>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  width: "250px",
  margin: "8px",
  borderRadius: "8px",
  border: "none",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto"
};
export default App;