
import mongoose from "mongoose";

const chunkSchema = new mongoose.Schema({
    documentId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "Document"
    },
    userId: {
        type: String,
        required: true,

    },
    text: {
        type: String,
        required: true
    },
    embedding: {
        type: [Number],
        required: true
    }
});
export default mongoose.model(
    "Chunk",
    chunkSchema

)