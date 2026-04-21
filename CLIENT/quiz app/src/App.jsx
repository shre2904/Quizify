import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import TeacherDashboard from "./pages/TeacherDashboard";
import CreateQuiz from "./pages/CreateQuiz";
import StudentDashboard from "./pages/StudentDashboard";
import AttemptQuiz from "./pages/AttemptQuiz";
import Leaderboard from "./pages/Leaderboard";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
        <Route path="/teacher/create" element={<CreateQuiz />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/quiz/:id" element={<AttemptQuiz />} />
        <Route path="/leaderboard/:quizId" element={<Leaderboard />} />
      </Routes>
    </Router>
  );
}

export default App;