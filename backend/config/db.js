
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        console.log("Connecting to MongoDB...");

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB Connected Successfully");

    } catch (error) {
        console.log("Error Name:", error.name);
        console.log("Error Code:", error.code);
        console.log("Error Message:", error.message);
        console.log("Full Error:", error);
        process.exit(1);
    }
};

module.exports = connectDB;
