const express = require("express");
const { login, signup } = require("../controllers/authcontroller");
const {createQuiz} = require("../controllers/quizController")
const authMiddleWares = require("../middlewares/authMiddlewares");
const isTeacher = require("../middlewares/isTeacher");
const router = express.Router();



router.post("/login",login);
router.post("/signup",signup);
router.post("/create",authMiddleWares,isTeacher,createQuiz);





module.exports = router;
