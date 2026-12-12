import { useState } from "react";
import { uploadPDF, askQuestion } from "../services/PdfApi";

function PdfChat() {

  const [file, setFile] = useState(null);

  const [documentId, setDocumentId] = useState("");

  const [question, setQuestion] = useState("");

  const [answer, setAnswer] = useState("");

  const [loading, setLoading] = useState(false);

  // Upload PDF
  const handleUpload = async () => {

    if (!file) {
      alert("Please select a PDF");
      return;
    }

    try {

      setLoading(true);

      const response = await uploadPDF(file);

      setDocumentId(response.data.documentId);

      alert("PDF uploaded successfully!");

    } catch (error) {

      alert(error.response?.data?.message || "Upload failed");

    } finally {

      setLoading(false);

    }

  };

  // Ask question
  const handleAsk = async () => {

    if (!documentId) {
      alert("Upload PDF first");
      return;
    }

    if (!question.trim()) {
      alert("Enter your question");
      return;
    }

    try {

      setLoading(true);

      const response = await askQuestion(
        question,
        documentId
      );

      setAnswer(response.data.answer);

    } catch (error) {

      alert(error.response?.data?.message || "Failed");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="chat-container">

      <h2>PDF AI Chatbot</h2>

      {/* PDF Upload */}

      <input
        type="file"
        accept=".pdf,application/pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handleUpload} disabled={loading}>
        Upload PDF
      </button>

      {documentId && (
        <p>PDF uploaded successfully!</p>
      )}

      <hr />

      {/* Ask Question */}

      <input
        type="text"
        placeholder="Ask something about your PDF..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button onClick={handleAsk} disabled={loading}>
        Ask AI
      </button>

      {loading && <p>Processing...</p>}

      {/* Display Answer */}

      {answer && (
        <div className="answer">
          <h3>AI Answer:</h3>
          <p>{answer}</p>
        </div>
      )}

    </div>

  );

}

export default PdfChat;