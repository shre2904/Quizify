import React, { useState, useContext } from "react";
import axios from "../utils/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/auth/login", { email, password });
      login(res.data.token, res.data.role, res.data.user);
      if (res.data.role === "teacher") {
        navigate("/teacher/dashboard");
      } else {
        navigate("/student/dashboard");
      }
    } catch (err) {
      console.error("Login error:", err);
      if (err.response && err.response.data && err.response.data.message) {
        alert(err.response.data.message);
      } else if (err.message) {
        alert(`Login failed: ${err.message}`);
      } else {
        alert("Login failed. Please try again.");
      }
    }
  };

  return (
    <div className="page-container-centered">
      <div className="card-medium">
        <h2 className="heading-2 text-center">Login</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
            />
          </div>
          <button type="submit" className="btn btn-full">Login</button>
        </form>
        <p className="text-secondary text-center" style={{ marginTop: "1rem" }}>
          Don't have an account? <Link to="/signup" className="btn" style={{ padding: "0", background: "none", color: "var(--accent-blue)" }}>Signup here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
