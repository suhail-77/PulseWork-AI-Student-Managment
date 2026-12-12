import express from "express";
import {
    uploadDocument,
    askQuestion
} from "../controllers/documentController.js";
import upload from "../middleware/upload.js";
const router = express.Router();
router.use((req, res, next) => {
    req.userId = "user_001";
    next();
});
router.post(
    "/upload",
    upload.single("file"),
    uploadDocument
);

router.post("/ask", askQuestion);
router.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    res.status(status).json({
        message: error.code === "LIMIT_FILE_SIZE"
            ? "PDF must be 5 MB or smaller."
            : error.message || "PDF upload failed."
    });
});
export default router;
