import React, { useState, useEffect, useContext } from "react";
import axios from "../utils/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const TeacherDashboard = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      const res = await axios.get("/quiz/teacher");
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

  const deleteQuiz = async (quizId) => {
    if (window.confirm("Are you sure you want to delete this quiz?")) {
      try {
        await axios.delete(`/quiz/${quizId}`);
        fetchQuizzes();
      } catch (err) {
        alert("Error deleting quiz");
      }
    }
  };

  if (loading) {
    return <div style={{ padding: "2rem" }}>Loading...</div>;
  }

  return (
    <div className="page-container">
      <nav className="nav-bar">
        <h1 className="heading-2">Teacher Dashboard</h1>
        <div className="flex">
          <span className="text-secondary" style={{ marginRight: "1rem" }}>Welcome, {user?.name}</span>
          <Link to="/teacher/create" className="btn btn-small">
            Create Quiz
          </Link>
          <button onClick={handleLogout} className="btn btn-danger btn-small">
            Logout
          </button>
        </div>
      </nav>

      <div className="section">
        <h2 className="heading-2">Your Quizzes</h2>
        {quizzes.length === 0 ? (
          <p className="text-secondary">No quizzes created yet. <Link to="/teacher/create" className="btn" style={{ padding: "0", background: "none", color: "var(--accent-blue)" }}>Create your first quiz!</Link></p>
        ) : (
          <div className="grid">
            {quizzes.map((quiz) => (
              <div key={quiz._id} className="quiz-card">
                <h3 className="quiz-title">{quiz.title}</h3>
                <p className="quiz-info"><strong>Description:</strong> {quiz.description}</p>
                <p className="quiz-info"><strong>Questions:</strong> {quiz.questions.length}</p>
                <p className="quiz-info"><strong>Time Limit:</strong> {quiz.timeLimit} minutes</p>
                <div style={{ marginTop: "1rem" }}>
                  <Link to={`/leaderboard/${quiz._id}`} className="btn btn-success btn-small">
                    View Leaderboard
                  </Link>
                  <button onClick={() => deleteQuiz(quiz._id)} className="btn btn-danger btn-small">
                    Delete Quiz
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherDashboard; 