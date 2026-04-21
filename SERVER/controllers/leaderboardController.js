const Result = require("../models/Result");
const User = require("../models/User");


const getleaderBoard = async (req , res) => {
    try {
        const {quizId} = req.params;
        
        console.log("Fetching leaderboard for quiz:", quizId);
         
        const results = await Result.find({quiz:quizId})
        .populate("student", "name email")
        .sort({ score: -1, createdAt: -1 }) 
        .limit(10); 

        console.log("Leaderboard results:", results);
        res.json(results);
    } catch (err) {
        console.error("Error fetching leaderboard:", err);
        res.status(500).json({ error: err.message });
    } 
}
module.exports = {getleaderBoard};