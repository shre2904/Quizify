const mongoose = require("mongoose");
require("dotenv").config();

exports.connect = () => {
    const uri = process.env.DATABASE_URL;

    if (!uri) {
        console.error("❌ DATABASE_URL is undefined. Check your .env file.");
        process.exit(1); // Stop execution
    }

    mongoose.connect(uri)
        .then(() => console.log("✅ Database connected"))
        .catch((err) => {
            console.error("❌ DB connection error:", err);
            process.exit(1);
        });
};
