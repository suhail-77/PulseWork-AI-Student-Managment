import mongoose from "mongoose";
export const connectTestDB = async () => {
    await mongoose.connect("mongodb://localhost:27017/StudentTesting");
    console.log("Connected to Test Database");
};

export const clearTestDB = async () => {
    await mongoose.connection.db.dropDatabase();
    console.log("Test Database cleared");
};

export const closeTestDB = async () => {
    await mongoose.disconnect();
    console.log("Disconnected from Test Database");
};