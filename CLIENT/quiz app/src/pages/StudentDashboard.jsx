import React, { useState, useEffect, useContext } from "react";
import axios from "../utils/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const StudentDashboard = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      const res = await axios.get("/quiz");
      setQuizzes(res.data);
    } catch (err) {
      console.error("Error fetching quizzes:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (loading) {
    return <div style={{ padding: "2rem" }}>Loading...</div>;
  }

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
        <h1 style={{ color: "rgba(255, 255, 255, 0.9)" }}>Student Dashboard</h1>
        <div>
          <span style={{ marginRight: "1rem", color: "rgba(255, 255, 255, 0.7)" }}>Welcome, {user?.name}</span>
          <button onClick={handleLogout} style={{
            padding: "0.5rem 1rem",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}>
            Logout
          </button>
        </div>
      </nav>

      <div>
        <h2 style={{ color: "rgba(255, 255, 255, 0.9)" }}>Available Quizzes</h2>
        {quizzes.length === 0 ? (
          <p style={{ color: "rgba(255, 255, 255, 0.7)" }}>No quizzes available at the moment.</p>
        ) : (
          <div style={{ display: "grid", gap: "1rem" }}>
            {quizzes.map((quiz) => (
              <div key={quiz._id} style={{
                padding: "1rem",
                border: "1px solid #444",
                borderRadius: "8px",
                backgroundColor: "#2a2a2a"
              }}>
                <h3 style={{ color: "rgba(255, 255, 255, 0.9)" }}>{quiz.title}</h3>
                <p style={{ color: "rgba(255, 255, 255, 0.7)" }}><strong>Description:</strong> {quiz.description}</p>
                <p style={{ color: "rgba(255, 255, 255, 0.7)" }}><strong>Questions:</strong> {quiz.questions.length}</p>
                <p style={{ color: "rgba(255, 255, 255, 0.7)" }}><strong>Time Limit:</strong> {quiz.timeLimit} minutes</p>
                <p style={{ color: "rgba(255, 255, 255, 0.7)" }}><strong>Created by:</strong> {quiz.teacher?.name || "Unknown"}</p>
                <div style={{ marginTop: "1rem" }}>
                  <Link to={`/quiz/${quiz._id}`} style={{
                    marginRight: "1rem",
                    padding: "0.5rem 1rem",
                    backgroundColor: "#007bff",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "4px"
                  }}>
                    Start Quiz
                  </Link>
                  <Link to={`/leaderboard/${quiz._id}`} style={{
                    padding: "0.5rem 1rem",
                    backgroundColor: "#28a745",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "4px"
                  }}>
                    View Leaderboard
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard; 