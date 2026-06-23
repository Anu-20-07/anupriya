import React, { useState } from "react";

function App() {
  const questions = [
    {
      question: "What is the capital of India?",
      options: ["Chennai", "Delhi", "Mumbai", "Kerala"],
      answer: "Delhi"
    },
    {
      question: "Which language is used in React?",
      options: ["Python", "Java", "JavaScript", "C++"],
      answer: "JavaScript"
    },
    {
      question: "2 + 2 = ?",
      options: ["3", "4", "5", "6"],
      answer: "4"
    }
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const checkAnswer = (option) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }

    const next = current + 1;

    if (next < questions.length) {
      setCurrent(next);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Online Quiz App</h1>

      {showScore ? (
        <h2>Your Score: {score} / {questions.length}</h2>
      ) : (
        <div>
          <h2>{questions[current].question}</h2>

          {questions[current].options.map((option, index) => (
            <div key={index}>
              <button
                onClick={() => checkAnswer(option)}
                style={{ margin: "10px", padding: "10px" }}
              >
                {option}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;