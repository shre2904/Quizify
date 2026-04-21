import React, { useState, useContext } from "react";
import axios from "../utils/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const CreateQuiz = () => {
  const [quiz, setQuiz] = useState({
    title: "",
    description: "",
    timeLimit: 30,
    questions: []
  });
  const [currentQuestion, setCurrentQuestion] = useState({
    question: "",
    options: ["", "", "", ""],
    correctOption: 0
  });
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleQuizChange = (e) => {
    setQuiz({ ...quiz, [e.target.name]: e.target.value });
  };

  const handleQuestionChange = (e) => {
    const value = e.target.name === 'correctOption' ? parseInt(e.target.value) : e.target.value;
    setCurrentQuestion({ ...currentQuestion, [e.target.name]: value });
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...currentQuestion.options];
    newOptions[index] = value;
    setCurrentQuestion({ ...currentQuestion, options: newOptions });
  };

  const addQuestion = () => {
    if (currentQuestion.question.trim() && currentQuestion.options.every(opt => opt.trim())) {
      setQuiz({
        ...quiz,
        questions: [...quiz.questions, { ...currentQuestion }]
      });
      setCurrentQuestion({
        question: "",
        options: ["", "", "", ""],
        correctOption: 0
      });
    } else {
      alert("Please fill all question fields");
    }
  };

  const removeQuestion = (index) => {
    const newQuestions = quiz.questions.filter((_, i) => i !== index);
    setQuiz({ ...quiz, questions: newQuestions });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (quiz.questions.length === 0) {
      alert("Please add at least one question");
      return;
    }

    try {
      await axios.post("/quiz", quiz);
      alert("Quiz created successfully!");
      navigate("/teacher/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Error creating quiz");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <nav style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        marginBottom: "2rem",
        padding: "1rem",
        backgroundColor: "#2a2a2a",
        borderRadius: "8px",
        border: "1px solid #444"
      }}>
        <h1 style={{ color: "rgba(255, 255, 255, 0.9)" }}>Create Quiz</h1>
        <div>
          <Link to="/teacher/dashboard" style={{ 
            marginRight: "1rem",
            padding: "0.5rem 1rem",
            backgroundColor: "#6c757d",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px"
          }}>
            Back to Dashboard
          </Link>
        </div>
      </nav>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "2rem" }}>
          <h2 style={{ color: "rgba(255, 255, 255, 0.9)" }}>Quiz Details</h2>
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ color: "rgba(255, 255, 255, 0.9)" }}>Title:</label><br />
            <input
              type="text"
              name="title"
              value={quiz.title}
              onChange={handleQuizChange}
              required
              style={{ width: "100%", padding: "0.5rem", marginTop: "0.5rem" }}
            />
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ color: "rgba(255, 255, 255, 0.9)" }}>Description:</label><br />
            <textarea
              name="description"
              value={quiz.description}
              onChange={handleQuizChange}
              required
              style={{ width: "100%", padding: "0.5rem", marginTop: "0.5rem", height: "100px" }}
            />
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ color: "rgba(255, 255, 255, 0.9)" }}>Time Limit (minutes):</label><br />
            <input
              type="number"
              name="timeLimit"
              value={quiz.timeLimit}
              onChange={handleQuizChange}
              min="1"
              required
              style={{ width: "100%", padding: "0.5rem", marginTop: "0.5rem" }}
            />
          </div>
        </div>

        <div style={{ marginBottom: "2rem" }}>
          <h2 style={{ color: "rgba(255, 255, 255, 0.9)" }}>Add Questions</h2>
          <div style={{ 
            padding: "1rem", 
            border: "1px solid #444", 
            borderRadius: "8px",
            backgroundColor: "#333"
          }}>
            <div style={{ marginBottom: "1rem" }}>
              <label style={{ color: "rgba(255, 255, 255, 0.9)" }}>Question:</label><br />
              <textarea
                name="question"
                value={currentQuestion.question}
                onChange={handleQuestionChange}
                style={{ width: "100%", padding: "0.5rem", marginTop: "0.5rem", height: "80px" }}
              />
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <label style={{ color: "rgba(255, 255, 255, 0.9)" }}>Options:</label><br />
              {currentQuestion.options.map((option, index) => (
                <div key={index} style={{ marginBottom: "0.5rem" }}>
                  <input
                    type="radio"
                    name="correctOption"
                    value={index}
                    checked={currentQuestion.correctOption === index}
                    onChange={handleQuestionChange}
                    style={{ marginRight: "0.5rem" }}
                  />
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                    style={{ width: "calc(100% - 30px)", padding: "0.5rem" }}
                  />
                </div>
              ))}
            </div>
            <button 
              type="button" 
              onClick={addQuestion}
              style={{
                padding: "0.5rem 1rem",
                backgroundColor: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Add Question
            </button>
          </div>
        </div>

        {quiz.questions.length > 0 && (
          <div style={{ marginBottom: "2rem" }}>
            <h2 style={{ color: "rgba(255, 255, 255, 0.9)" }}>Questions ({quiz.questions.length})</h2>
            {quiz.questions.map((q, index) => (
              <div key={index} style={{
                padding: "1rem",
                border: "1px solid #444",
                borderRadius: "8px",
                marginBottom: "1rem",
                backgroundColor: "#2a2a2a"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h4 style={{ color: "rgba(255, 255, 255, 0.9)" }}>Question {index + 1}</h4>
                  <button 
                    type="button"
                    onClick={() => removeQuestion(index)}
                    style={{
                      padding: "0.25rem 0.5rem",
                      backgroundColor: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer"
                    }}
                  >
                    Remove
                  </button>
                </div>
                <p style={{ color: "rgba(255, 255, 255, 0.9)" }}><strong>{q.question}</strong></p>
                <ul style={{ color: "rgba(255, 255, 255, 0.7)" }}>
                  {q.options.map((option, optIndex) => (
                    <li key={optIndex} style={{ 
                      color: optIndex === q.correctOption ? "#28a745" : "rgba(255, 255, 255, 0.7)",
                      fontWeight: optIndex === q.correctOption ? "bold" : "normal"
                    }}>
                      {option} {optIndex === q.correctOption && "(Correct)"}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        <button 
          type="submit"
          style={{
            padding: "1rem 2rem",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "1.1rem"
          }}
        >
          Create Quiz
        </button>
      </form>
    </div>
  );
};

export default CreateQuiz; 