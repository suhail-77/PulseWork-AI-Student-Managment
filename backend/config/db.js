import mongoose from "mongoose";

async function connectDB() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is not defined in environment variables");
        }
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Atlas connected");
    } catch (error) {
        console.error("MongoDB Atlas connection failed:", error.message);
        process.exit(1);
    }
}
export default connectDB;
