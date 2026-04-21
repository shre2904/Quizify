import React, { useState } from "react";
import axios from "../utils/axios";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/auth/signup", form);
      alert("Signup successful. Please login.");
      navigate("/login");
    } catch (err) {
      console.error("Signup error:", err);
      if (err.response && err.response.data && err.response.data.message) {
        alert(err.response.data.message);
      } else if (err.message) {
        alert(`Signup failed: ${err.message}`);
      } else {
        alert("Signup failed. Please try again.");
      }
    }
  };

  return (
    <div className="page-container-centered">
      <div className="card-medium">
        <h2 className="heading-2 text-center">Signup</h2>
        <form onSubmit={handleSignup}>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              required
              onChange={handleChange}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              required
              onChange={handleChange}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              required
              onChange={handleChange}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <select 
              name="role" 
              value={form.role} 
              onChange={handleChange}
              className="form-select"
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>
          <button type="submit" className="btn btn-full">Signup</button>
        </form>
        <p className="text-secondary text-center" style={{ marginTop: "1rem" }}>
          Already have an account? <Link to="/login" className="btn" style={{ padding: "0", background: "none", color: "var(--accent-blue)" }}>Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
