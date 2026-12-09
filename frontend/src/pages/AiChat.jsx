
import { useState } from "react";
import { askAI } from "../services/aiApi";

function AIChat() {

    const [message, setMessage] = useState("");
    const [reply, setReply] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!message.trim()) return;

        setLoading(true);
        setReply("");

        try {
            const response = await askAI(message);

            setReply(response.answer);

        } catch (error) {
            console.error("AI Error:", error);
            setReply(error.message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex-1 min-h-screen bg-gray-100 p-6">

            <div className="max-w-4xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    AI Assistant
                </h1>

                <p className="text-gray-500 mb-6">
                    Ask questions and get answers from Gemini AI.
                </p>

                <div className="bg-white rounded-xl shadow-md p-6">

                    <form onSubmit={handleSubmit}>

                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Ask something..."
                            rows={4}
                            className="w-full border border-gray-300 rounded-lg p-4 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        />

                        <button
                            type="submit"
                            disabled={loading || !message.trim()}
                            className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? "Generating..." : "Ask AI"}
                        </button>

                    </form>

                    {loading && (
                        <p className="mt-6 text-gray-500">
                            Gemini is thinking...
                        </p>
                    )}

                    {reply && (
                        <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-5">

                            <h2 className="font-bold text-lg text-gray-800 mb-3">
                                AI Response
                            </h2>

                            <p className="text-gray-700 whitespace-pre-wrap leading-7">
                                {reply}
                            </p>

                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default AIChat;
