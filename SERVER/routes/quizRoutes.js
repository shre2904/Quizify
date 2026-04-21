const express = require("express");
const router = express.Router();
const { createQuiz , getAllQuiz , attemptQuiz, getAllQuizById } = require("../controllers/quizController");
const authMiddlewares = require("../middlewares/authMiddlewares");
const isTeacher = require("../middlewares/isTeacher");
const Quiz = require("../models/Quiz");

// Create a quiz (only for teachers)
router.post("/", authMiddlewares, isTeacher, createQuiz);

// Get all quizzes for students
router.get("/", authMiddlewares, getAllQuiz);

// Get teacher's quizzes
router.get("/teacher", authMiddlewares, isTeacher, getAllQuiz);

// Get quiz by ID
router.get("/:quizId", getAllQuizById);

// Delete quiz (only for teachers)
router.delete("/:quizId", authMiddlewares, isTeacher, async (req, res) => {
  try {
    const quiz = await Quiz.findByIdAndDelete(req.params.quizId);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    res.json({ message: "Quiz deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting quiz" });
  }
});

// Submit quiz attempt
router.post("/:quizId/submit", authMiddlewares, attemptQuiz);

module.exports = router;
