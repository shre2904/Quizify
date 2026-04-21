const Quiz = require("../models/Quiz.js");
const Result = require("../models/Result.js");


const createQuiz = async (req, res) => {
    try {
        const { title, description, questions, timeLimit } = req.body;
        
        const quiz = await Quiz.create({
            title,
            description,
            questions,
            timeLimit,
            createdBy: req.user.id,
        });
        
        return res.status(201).json({ 
            message: "Quiz created successfully", 
            quiz 
        });
    } catch (error) {
        console.error("Error creating quiz:", error);
        return res.status(500).json({ 
            success: false,
            message: "Quiz is not created",
        });
    }
}

//GET ALL QUIZ FOR STUDENTS ONLY 
const getAllQuiz = async (req,res) => {
    try {
        const quizzes = await Quiz.find()
            .populate('createdBy', 'name')
            .select('title description questions timeLimit createdBy');
        
        // Transform the data to match frontend expectations
        const transformedQuizzes = quizzes.map(quiz => ({
            _id: quiz._id,
            title: quiz.title,
            description: quiz.description,
            questions: quiz.questions,
            timeLimit: quiz.timeLimit,
            teacher: quiz.createdBy
        }));
        
        return res.json(transformedQuizzes);
    } catch (error) {
        console.error("Error fetching quizzes:", error);
        return res.status(500).json({
            success: false,
            message: "Quizzes not found",
        });
    }
}

  //get quiz by using quiz id
  
  const getAllQuizById = async (req, res) => {
  
    const quiz = await Quiz.findById(req.params.quizId);
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });
  res.json(quiz);
}

//attempt quiz 
const attemptQuiz = async (req, res) => {
    try {
        const quizId = req.params.quizId;
        const { answers, timeTaken } = req.body;
        
        console.log("📝 Quiz submission attempt:", { quizId, answers, timeTaken, userId: req.user.id });
        
        const quiz = await Quiz.findById(quizId);
        
        if (!quiz) {
            console.log("❌ Quiz not found:", quizId);
            return res.status(404).json({ message: "Quiz not found" });
        }

        let score = 0;

        quiz.questions.forEach((q, index) => {
            const userAnswer = answers.find(
                (ans) => ans.questionIndex === index
            );
            
            console.log(`Question ${index}: User answer = ${userAnswer?.selectedAnswer}, Correct answer = ${q.correctOption}`);
            
            if (userAnswer && userAnswer.selectedAnswer === q.correctOption) {
                score++;
                console.log(`✅ Correct! Score: ${score}`);
            } else {
                console.log(`❌ Wrong! Score: ${score}`);
            }
        });

        console.log("📊 Score calculated:", { score, total: quiz.questions.length });

        // Save result
        const result = await Result.create({
            student: req.user.id,
            quiz: quiz._id,
            score,
            total: quiz.questions.length,
            timeTaken: timeTaken || 0
        });

        console.log("✅ Result saved:", result._id);

        res.status(200).json({
            message: "Quiz submitted",
            score,
            total: quiz.questions.length,
        });
    } catch (error) {
        console.error("🚨 Error in attemptQuiz:", error);
        return res.status(500).json({
            success: false,
            message: "Issue while submitting a quiz",
            error: error.message
        });
    }
}

module.exports = {createQuiz , getAllQuiz , attemptQuiz , getAllQuizById};