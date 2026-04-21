const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
    question:String,
    options:[String],
    correctOption:Number,
});
const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  questions: [questionSchema],
  timeLimit: {
    type: Number,
    required: true,
    default: 30
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
}, {
  timestamps: true
});

module.exports = mongoose.model("Quiz", quizSchema);