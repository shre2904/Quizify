import React, { useState, useEffect, useContext } from "react";
import axios from "../utils/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, useParams, Link } from "react-router-dom";

const Leaderboard = () => {
  const [quiz, setQuiz] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const { quizId } = useParams();

  useEffect(() => {
    fetchLeaderboard();
  }, [quizId]);

  const fetchLeaderboard = async () => {
    try {
      console.log("Fetching leaderboard for quiz:", quizId);
      const [quizRes, leaderboardRes] = await Promise.all([
        axios.get(`/quiz/${quizId}`),
        axios.get(`/leaderboard/${quizId}`)
      ]);
      console.log("Quiz data:", quizRes.data);
      console.log("Leaderboard data:", leaderboardRes.data);
      setQuiz(quizRes.data);
      setResults(leaderboardRes.data);
    } catch (err) {
      console.error("Error fetching leaderboard:", err);
    } finally {
      setLoading(false);
    }
  };

  const getRankColor = (rank) => {
    switch (rank) {
      case 1: return "#ffd700"; // Gold
      case 2: return "#c0c0c0"; // Silver
      case 3: return "#cd7f32"; // Bronze
      default: return "transparent";
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return <div style={{ padding: "2rem" }}>Loading leaderboard...</div>;
  }

  if (!quiz) {
    return <div style={{ padding: "2rem" }}>Quiz not found</div>;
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
        <h1 style={{ color: "rgba(255, 255, 255, 0.9)" }}>Leaderboard</h1>
        <div>
          {user?.role === "teacher" ? (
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
          ) : (
            <Link to="/student/dashboard" style={{
              marginRight: "1rem",
              padding: "0.5rem 1rem",
              backgroundColor: "#6c757d",
              color: "white",
              textDecoration: "none",
              borderRadius: "4px"
            }}>
              Back to Dashboard
            </Link>
          )}
          <Link to={`/quiz/${quizId}`} style={{
            padding: "0.5rem 1rem",
            backgroundColor: "#007bff",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px"
          }}>
            Take Quiz
          </Link>
        </div>
      </nav>

      <div style={{ marginBottom: "2rem" }}>
        <h2 style={{ color: "rgba(255, 255, 255, 0.9)" }}>{quiz.title}</h2>
        <p style={{ color: "rgba(255, 255, 255, 0.7)" }}><strong>Description:</strong> {quiz.description}</p>
        <p style={{ color: "rgba(255, 255, 255, 0.7)" }}><strong>Total Questions:</strong> {quiz.questions.length}</p>
        <p style={{ color: "rgba(255, 255, 255, 0.7)" }}><strong>Time Limit:</strong> {quiz.timeLimit} minutes</p>
        <p style={{ color: "rgba(255, 255, 255, 0.7)" }}><strong>Created by:</strong> {quiz.teacher?.name || "Unknown"}</p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h2 style={{ color: "rgba(255, 255, 255, 0.9)" }}>Results ({results.length} participants)</h2>
        {results.length === 0 ? (
          <p style={{ color: "rgba(255, 255, 255, 0.7)" }}>No one has taken this quiz yet.</p>
        ) : (
          <div style={{ 
            display: "grid", 
            gap: "1rem",
            maxWidth: "800px"
          }}>
            {results.map((result, index) => (
              <div key={result._id} style={{
                display: "flex",
                alignItems: "center",
                padding: "1rem",
                border: "1px solid #444",
                borderRadius: "8px",
                backgroundColor: "#2a2a2a",
                borderLeft: `5px solid ${getRankColor(index + 1)}`
              }}>
                <div style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: getRankColor(index + 1),
                  color: index < 3 ? "white" : "black",
                  fontWeight: "bold",
                  fontSize: "1.2rem",
                  marginRight: "1rem"
                }}>
                  {index + 1}
                </div>
                
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: "0 0 0.5rem 0", color: "rgba(255, 255, 255, 0.9)" }}>
                    {result.student?.name || "Unknown"}
                    {result.student?._id === user?._id && (
                      <span style={{
                        marginLeft: "0.5rem",
                        padding: "0.25rem 0.5rem",
                        backgroundColor: "#007bff",
                        color: "white",
                        borderRadius: "4px",
                        fontSize: "0.8rem"
                      }}>
                        You
                      </span>
                    )}
                  </h3>
                  <div style={{ display: "flex", gap: "2rem", fontSize: "0.9rem", color: "rgba(255, 255, 255, 0.7)" }}>
                    <span><strong>Score:</strong> {result.score}/{quiz.questions.length}</span>
                    <span><strong>Percentage:</strong> {Math.round((result.score / quiz.questions.length) * 100)}%</span>
                    <span><strong>Time Taken:</strong> {formatTime(result.timeTaken)}</span>
                    <span><strong>Completed:</strong> {new Date(result.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ 
        padding: "1rem", 
        backgroundColor: "#333", 
        borderRadius: "8px",
        maxWidth: "800px",
        border: "1px solid #444"
      }}>
        <h3 style={{ color: "rgba(255, 255, 255, 0.9)" }}>Statistics</h3>
        {results.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", color: "rgba(255, 255, 255, 0.7)" }}>
            <div>
              <strong>Average Score:</strong> {Math.round(results.reduce((acc, r) => acc + r.score, 0) / results.length)}/{quiz.questions.length}
            </div>
            <div>
              <strong>Highest Score:</strong> {Math.max(...results.map(r => r.score))}/{quiz.questions.length}
            </div>
            <div>
              <strong>Lowest Score:</strong> {Math.min(...results.map(r => r.score))}/{quiz.questions.length}
            </div>
            <div>
              <strong>Average Time:</strong> {formatTime(Math.round(results.reduce((acc, r) => acc + r.timeTaken, 0) / results.length))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard; 