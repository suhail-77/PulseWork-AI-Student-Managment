import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import dotenv from "dotenv";
import { createServer } from "node:http";
import { Server } from "socket.io";

dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";

const PORT = process.env.PORT;

const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: [
            process.env.CLIENT_URL,
            "https://pulse-work-ai-student-managment.vercel.app",
            "http://localhost:5173"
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

async function startServer() {
    await connectDB();

    server.listen(PORT, "0.0.0.0", () => {
        console.log(`server running on port ${PORT}`);
    });
}
startServer();