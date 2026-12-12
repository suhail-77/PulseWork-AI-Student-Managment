import { PDFParse } from "pdf-parse";
import mongoose from "mongoose";

import { Document } from "../models/Document.js";
import Chunk from "../models/Chunk.js";

import {
    createEmbedding,
    generateAnswer
} from "../services/geminiService.js";

const splitText = (text) => {
    const words = text.split(/\s+/);
    const chunks = [];

    for (let i = 0; i < words.length; i += 150) {
        chunks.push(words.slice(i, i + 180).join(" "));
    }

    return chunks;
}

export const uploadDocument = async (req, res) => {
    let document;

    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload  PDF"
            });
        }
    if (!req.userId) {
            return res.status(401).json({
                message: "User not autenticated"
            });
        }
        const parser = new PDFParse({
            data: new Uint8Array(req.file.buffer)
        });

        let result;

        try {
            result = await parser.getText();
        } finally {
            await parser.destroy();
        }

        const pdfText = result.text;

        if (!pdfText?.trim()) {
            return res.status(400).json({
                message: "No readable text found in PDF"
            });
        }

        const textChunks = splitText(pdfText);

        document = await Document.create({
            userId: req.userId,
            fileName: req.file.originalname
        });

        const chunkDocuments = [];

        for (const text of textChunks) {
            const embedding = await createEmbedding(
                text,
                "RETRIEVAL_DOCUMENT"
            );

            chunkDocuments.push({
                documentId: document._id,
                userId: req.userId,
                text,
                embedding
            });
        }

        await Chunk.insertMany(chunkDocuments);

        res.status(201).json({
            message: "PDF uploaded sucsessfully",
            documentId: document._id,
            fileName: document.fileName,
            totalChunks: chunkDocuments.length
        });
    } catch (error) {
        console.log("Upload Error:", error);

        if (document) {
            await Chunk.deleteMany({
                documentId: document._id
            });

            await Document.findByIdAndDelete(document._id);
        }

        res.status(500).json({
            message: "PDF upload failed",
            error: error.message
        });
    }
};

export const askQuestion = async (req, res) => {
    try {
        const { question, documentId } = req.body;

        if (!question?.trim() || !documentId) {
            return res.status(400).json({
                message: "Question and document ID required"
            });
        }

        if (!mongoose.isValidObjectId(documentId)) {
            return res.status(400).json({
                message: "Invalid document ID"
            });
        }

        const document = await Document.findOne({
            _id: documentId,
            userId: req.userId
        });

        if (!document) {
            return res.status(404).json({
                message: "PDF not found"
            });
        }

        const embedding = await createEmbedding(
            question,
            "RETRIEVAL_QUERY"
        );

        const candidates = await Chunk.find({
            userId: req.userId,
            documentId: document._id
        }).select("text embedding").lean();

        const similarity = (a, b) => {
            let dot = 0;
            let normA = 0;
            let normB = 0;
            for (let i = 0; i < Math.min(a.length, b.length); i += 1) {
                dot += a[i] * b[i];
                normA += a[i] * a[i];
                normB += b[i] * b[i];
            }
            return dot / (Math.sqrt(normA) * Math.sqrt(normB) || 1);
        };
        const chunks = candidates
            .map((chunk) => ({ ...chunk, score: similarity(embedding, chunk.embedding) }))
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);

        if (chunks.length === 0) {
            return res.json({
                question,
                answer: "answer not found in uploaded document."
            });
        }
        const context = chunks.map(c => c.text).join("\n");
        const answer = await generateAnswer(question, context);
        res.json({
            question,
            answer

        });
    }
    catch (error) {
        console.error("Question error:", error);
        res.status(500).json({
            message: "Question could not be answered",
            error: error.message
        });
    }
};
