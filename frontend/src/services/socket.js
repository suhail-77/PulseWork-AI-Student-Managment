import { io } from "socket.io-client";

const socketUrl = import.meta.env.VITE_SOCKET_URL
    || (import.meta.env.PROD ? "https://pulsework-ai-student-managment.onrender.com" : "http://localhost:5000");

const socket = io(socketUrl, {
    withCredentials: true,
    autoConnect: false
});

socket.on("connect", () => {
    console.log("Socket Connected:", socket.id);
});

socket.on("connect_error", (error) => {
    console.log("Socket Connection Error:", error.message);
});

export default socket;