import mongoose from "mongoose";
const documentSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        index: true
    },
    fileName: {
        type: String,
        required: true
    }
}, { timestamps: true });

export const Document = mongoose.model("Document", documentSchema);
