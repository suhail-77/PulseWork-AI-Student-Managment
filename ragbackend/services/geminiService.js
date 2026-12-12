import {GoogleGenAI} from "@google/genai";
let ai;
const getClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        throw new Error("GEMINI_API_KEY is missing from ragbackend/.env");
    }
    ai ??= new GoogleGenAI({ apiKey });
    return ai;
};
export const createEmbedding=async(text,taskType)=>{
    const response=await getClient().models.embedContent({
        model:"gemini-embedding-001",
        contents:text,

        config:{
            taskType:taskType
        }
    });
    return response.embeddings[0].values;
};
 
export const generateAnswer=async(question,context)=>{
    const response=await getClient().models.generateContent({
        model:"gemini-3.5-flash-lite",
        contents: `
        Answering using only the following document information.
        Document:
        ${context}
        Question:
        ${question}
        If the answer is not available,
        say "Answer not found in the uploaded document."`
    });
    return response.text;
};
