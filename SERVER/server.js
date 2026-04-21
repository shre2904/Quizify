//intitate the server 
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const app = express();

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173", // Allow requests from frontend
  credentials: true
}));

app.use(express.json());

// Health check endpoint
app.get("/api/health", (req, res) => {
    res.json({ message: "Server is running", timestamp: new Date().toISOString() });
});

//import routes 
const authRoutes = require("./routes/authRoutes");
const quizRoutes = require("./routes/quizRoutes");
const leaderboardRoutes = require("./routes/leaderboardRoutes");

//mount the routes 
app.use("/api/auth", authRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/leaderboard", leaderboardRoutes);

//database connect
require('./config/database').connect();

//activate the server 
const PORT = process.env.PORT  || 9000 ;
app.listen(PORT , () => {
    console.log(`app is listening at ${PORT}`);
})

