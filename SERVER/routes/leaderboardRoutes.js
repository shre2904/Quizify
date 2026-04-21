const express = require("express");
const router = express.Router();
const { getleaderBoard } = require("../controllers/leaderboardController");
const authMiddlewares = require("../middlewares/authMiddlewares");

router.get("/:quizId", authMiddlewares, getleaderBoard);

module.exports = router;
