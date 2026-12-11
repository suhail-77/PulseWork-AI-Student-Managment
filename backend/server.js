import dns from "node:dns";
try {
    dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch {
    // Keep system DNS if custom resolver setup fails
}

import dotenv from "dotenv";
import { createServer } from "node:http";
import mongoose from "mongoose";
import { Server } from "socket.io";

dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";

const PORT = process.env.PORT || 5000;

const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: [
            process.env.CLIENT_URL,
            "https://pulse-work-ai-student-managment.vercel.app",
            "http://localhost:5173",
            "http://localhost:8080",
            "http://127.0.0.1:8080"
        ].filter(Boolean),
        credentials: true,
    },
});

io.use(socketAuth);

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected");
    });
});

async function shutdown(signal) {
    console.log(`Received ${signal}, shutting down cleanly...`);
    io.close();
    server.closeIdleConnections?.();
    server.close(async () => {
        await mongoose.connection.close();
        process.exit(0);
    });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

async function startServer() {
    await connectDB();

    server.listen(PORT, "0.0.0.0", () => {
        console.log(`server running on port ${PORT}`);
    });
}
startServer();