
import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    try {
        const cookieHeader = socket.handshake.headers.cookie || "";

        const token = cookieHeader
            .split(";")
            .find((item) => item.trim().startsWith("token="))
            ?.trim()
            .split("=")[1];

        if (!token) {
            return next(new Error("Authentication required"));
        }

        const decoded = jwt.verify(
            decodeURIComponent(token),
            process.env.JWT_SECRET
        );

        socket.user = decoded;

        next();

    } catch (error) {
        console.error("Socket authentication error:", error.message);
        next(new Error("Invalid or Expired Token"));
    }
};

export default socketAuth;
