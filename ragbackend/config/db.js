import mongoose from "mongoose";
import dns from "node:dns";

if (process.platform === "win32") {
    dns.setServers(["8.8.8.8", "8.8.4.4"]);
}

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MONGODB CONNECTED")
    } catch (error) {
        console.log(error.message);
        process.exit(1)
    }
}

export default connectDB