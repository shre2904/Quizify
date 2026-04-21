import React, { useState, useEffect, useContext } from "react";
import axios from "../utils/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, useParams, Link } from "react-router-dom";

const AttemptQuiz = () => {
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchQuiz();
  }, [id]);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft]);

  const fetchQuiz = async () => {
    try {
      const res = await axios.get(`/quiz/${id}`);
      console.log("Fetched quiz data:", res.data);
      console.log("Quiz questions:", res.data.questions);
      setQuiz(res.data);
      setTimeLeft(res.data.timeLimit * 60); // Convert to seconds
    } catch (err) {
      console.error("Error loading quiz:", err);
      alert("Error loading quiz");
      navigate("/student/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionIndex]: answerIndex
    }));
  };

  const handleSubmit = async () => {
    if (submitting) return;
    
    setSubmitting(true);
    try {
      const timeTaken = (quiz.timeLimit * 60) - timeLeft; // Calculate time taken in seconds
      const submissionData = {
        answers: Object.keys(answers).map(qIndex => ({
          questionIndex: parseInt(qIndex),
          selectedAnswer: answers[qIndex]
        })),
        timeTaken
      };
      
      console.log("Submitting quiz data:", submissionData);
      console.log("Quiz questions:", quiz.questions);
      
      const res = await axios.post(`/quiz/${id}/submit`, submissionData);
      
      console.log("Quiz submission response:", res.data);
      console.log("Response score:", res.data.score);
      console.log("Response total:", res.data.total);
      console.log("Quiz questions length:", quiz.questions.length);
      
      const scoreMessage = `Quiz completed! Your score: ${res.data.score}/${res.data.total || quiz.questions.length}`;
      console.log("Alert message:", scoreMessage);
      alert(scoreMessage);
      
      // Add a small delay to ensure the alert is shown
      setTimeout(() => {
        navigate("/student/dashboard");
      }, 100);
    } catch (err) {
      console.error("Quiz submission error:", err);
      alert("Error submitting quiz");
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return <div style={{ padding: "2rem" }}>Loading quiz...</div>;
  }

  if (!quiz) {
    return <div style={{ padding: "2rem" }}>Quiz not found</div>;
  }

  const currentQ = quiz.questions[currentQuestion];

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
        <h1 style={{ color: "rgba(255, 255, 255, 0.9)" }}>{quiz.title}</h1>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <div style={{
            padding: "0.5rem 1rem",
            backgroundColor: timeLeft < 300 ? "#dc3545" : "#28a745",
            color: "white",
            borderRadius: "4px",
            fontWeight: "bold"
          }}>
            Time: {formatTime(timeLeft)}
          </div>
          <Link to="/student/dashboard" style={{
            padding: "0.5rem 1rem",
            backgroundColor: "#6c757d",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px"
          }}>
            Exit Quiz
          </Link>
        </div>
      </nav>

      <div style={{ marginBottom: "2rem" }}>
        <h2 style={{ color: "rgba(255, 255, 255, 0.9)" }}>Question {currentQuestion + 1} of {quiz.questions.length}</h2>
        <p style={{ fontSize: "1.1rem", marginBottom: "1rem", color: "rgba(255, 255, 255, 0.9)" }}>{currentQ.question}</p>
        
        <div style={{ display: "grid", gap: "0.5rem" }}>
          {currentQ.options.map((option, index) => (
            <label key={index} style={{
              display: "flex",
              alignItems: "center",
              padding: "1rem",
              border: "2px solid #444",
              borderRadius: "8px",
              cursor: "pointer",
              backgroundColor: answers[currentQuestion] === index ? "#1e3a8a" : "#2a2a2a",
              color: "rgba(255, 255, 255, 0.9)",
              transition: "all 0.2s"
            }}>
              <input
                type="radio"
                name={`question-${currentQuestion}`}
                value={index}
                checked={answers[currentQuestion] === index}
                onChange={() => handleAnswerSelect(currentQuestion, index)}
                style={{ marginRight: "1rem" }}
              />
              {option}
            </label>
          ))}
        </div>
      </div>

      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        marginBottom: "2rem"
      }}>
        <div>
          <h3 style={{ color: "rgba(255, 255, 255, 0.9)" }}>Question Navigation</h3>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {quiz.questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                style={{
                  padding: "0.5rem",
                  border: "1px solid #444",
                  borderRadius: "4px",
                  backgroundColor: answers[index] !== undefined ? "#28a745" : "#2a2a2a",
                  color: answers[index] !== undefined ? "white" : "rgba(255, 255, 255, 0.9)",
                  cursor: "pointer"
                }}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ 
        display: "flex", 
        justifyContent: "space-between",
        padding: "1rem",
        backgroundColor: "#333",
        borderRadius: "8px",
        border: "1px solid #444"
      }}>
        <button
          onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
          disabled={currentQuestion === 0}
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: currentQuestion === 0 ? "#6c757d" : "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: currentQuestion === 0 ? "not-allowed" : "pointer"
          }}
        >
          Previous
        </button>
        
        {currentQuestion === quiz.questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            disabled={submitting}
            style={{
              padding: "0.75rem 1.5rem",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: submitting ? "not-allowed" : "pointer"
            }}
          >
            {submitting ? "Submitting..." : "Submit Quiz"}
          </button>
        ) : (
          <button
            onClick={() => setCurrentQuestion(prev => Math.min(quiz.questions.length - 1, prev + 1))}
            style={{
              padding: "0.75rem 1.5rem",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Next
          </button>
        )}
      </div>

      <div style={{ marginTop: "2rem", padding: "1rem", backgroundColor: "#333", borderRadius: "8px", border: "1px solid #444" }}>
        <h3 style={{ color: "rgba(255, 255, 255, 0.9)" }}>Progress Summary</h3>
        <p style={{ color: "rgba(255, 255, 255, 0.7)" }}>Questions answered: {Object.keys(answers).length} / {quiz.questions.length}</p>
        <p style={{ color: "rgba(255, 255, 255, 0.7)" }}>Time remaining: {formatTime(timeLeft)}</p>
      </div>
    </div>
  );
};

export default AttemptQuiz; 