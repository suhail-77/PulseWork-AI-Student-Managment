import dns from "node:dns";
import mongoose from "mongoose";

const CONNECTION_STATES = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
};

let listenersAttached = false;
const systemDnsServers = dns.getServers();

function attachConnectionListeners() {
    if (listenersAttached) return;
    listenersAttached = true;

    mongoose.connection.on("error", (err) => {
        console.error("MongoDB Atlas connection error:", err.message);
    });

    mongoose.connection.on("disconnected", () => {
        console.warn("MongoDB Atlas disconnected");
    });

    mongoose.connection.on("reconnected", () => {
        console.log("MongoDB Atlas reconnected");
    });
}

export function getDatabaseStatus() {
    const readyState = mongoose.connection.readyState;
    return {
        connected: readyState === 1,
        state: CONNECTION_STATES[readyState] || "unknown",
        host: mongoose.connection.host || null,
        dbName: mongoose.connection.name || null,
    };
}

function isDnsOrSrvError(error) {
    const message = error?.message || "";
    return (
        error?.code === "ESERVFAIL" ||
        error?.code === "ENOTFOUND" ||
        error?.code === "ETIMEOUT" ||
        message.includes("querySrv") ||
        message.includes("ENOTFOUND")
    );
}

async function connectDB() {
    const uri = process.env.MONGO_URI?.trim();
    if (!uri) {
        console.error("MongoDB Atlas connection failed: MONGO_URI is not defined in environment variables");
        process.exit(1);
    }

    if (uri.includes("<db_username>") || uri.includes("<db_password>")) {
        console.error("MongoDB Atlas connection failed: MONGO_URI still contains placeholder credentials");
        process.exit(1);
    }

    attachConnectionListeners();

    const maxAttempts = 3;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            await mongoose.connect(uri, {
                serverSelectionTimeoutMS: 10000,
                socketTimeoutMS: 45000,
            });
            console.log(
                `MongoDB Atlas connected (host: ${mongoose.connection.host}, db: ${mongoose.connection.name})`
            );
            return mongoose.connection;
        } catch (error) {
            console.error(
                `MongoDB Atlas connection attempt ${attempt}/${maxAttempts} failed:`,
                error.message
            );

            // Fall back to container/system DNS if custom public DNS fails on restricted networks
            if (attempt === 1 && isDnsOrSrvError(error) && systemDnsServers.length > 0) {
                try {
                    dns.setServers(systemDnsServers);
                } catch {
                    // Ignore DNS reset failure and continue retry loop
                }
            }

            if (attempt === maxAttempts) {
                process.exit(1);
            }

            await new Promise((resolve) => setTimeout(resolve, 2000));
        }
    }
}

export default connectDB;
