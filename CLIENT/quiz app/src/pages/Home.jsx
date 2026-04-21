import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="page-container-centered">
      <div className="card-large">
        <h1 className="heading-1">Quizify</h1>
        <p className="text-secondary" style={{ fontSize: "1.2rem", marginBottom: "2rem" }}>
          Create, take, and track quizzes with ease
        </p>
        
        <div className="flex flex-center flex-wrap gap-1">
          <Link to="/login" className="btn btn-large">
            Login
          </Link>
          <Link to="/signup" className="btn btn-success btn-large">
            Sign Up
          </Link>
        </div>
        
        <div className="section" style={{ 
          marginTop: "3rem",
          padding: "2rem",
          backgroundColor: "var(--bg-tertiary)",
          borderRadius: "8px",
          border: "1px solid var(--border-color)"
        }}>
          <h2 className="heading-2">Features</h2>
          <div className="grid-auto-fit" style={{ textAlign: "left" }}>
            <div>
              <h3 className="heading-3">For Teachers</h3>
              <ul className="text-secondary">
                <li>Create custom quizzes</li>
                <li>Set time limits</li>
                <li>View results and analytics</li>
                <li>Track student performance</li>
              </ul>
            </div>
            <div>
              <h3 className="heading-3">For Students</h3>
              <ul className="text-secondary">
                <li>Take quizzes online</li>
                <li>Real-time timer</li>
                <li>View leaderboards</li>
                <li>Track your progress</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 