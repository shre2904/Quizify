const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
    student:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    quiz:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Quiz",
        required:true,
    },
    score:Number,
    total:Number,
    timeTaken: {
        type: Number,
        default: 0
    },
    submittedAt:{
        type:Date,
        default:Date.now,
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Result",resultSchema);