import { useState } from "react";
import { askQuestion, uploadPDF } from "../../services/PdfApi.js";

function PdfChat() {
  const [file, setFile] = useState(null);
  const [documentId, setDocumentId] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!file) {
      setError("Choose a PDF to upload.");
      return;
    }

    setLoading(true);
    setError("");
    setAnswer("");
    try {
      const response = await uploadPDF(file);
      setDocumentId(response.data.documentId);
    } catch (uploadError) {
      setError(uploadError.response?.data?.message || "PDF upload failed. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleAsk = async (event) => {
    event.preventDefault();
    if (!documentId) {
      setError("Upload a PDF before asking a question.");
      return;
    }
    if (!question.trim()) {
      setError("Enter a question about your PDF.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await askQuestion(question, documentId);
      setAnswer(response.data.answer);
    } catch (askError) {
      setError(askError.response?.data?.message || "Could not get an answer. Check the backend and API configuration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="chat-container">
      <header className="page-header">
        <span className="eyebrow">YOUR DOCUMENTS, IN CONTEXT</span>
        <h1>Ask your PDF</h1>
        <p>Upload a document, then ask a question grounded in its content.</p>
      </header>

      <section className="chat-card" aria-label="PDF question and answer">
        <form onSubmit={handleUpload} className="upload-panel">
          <label htmlFor="pdf-file">PDF document</label>
          <div className="upload-row">
            <input id="pdf-file" type="file" accept=".pdf,application/pdf" onChange={(event) => setFile(event.target.files?.[0] || null)} />
            <button type="submit" disabled={loading}>{loading ? "Working…" : "Upload PDF"}</button>
          </div>
          <p className="hint">PDF files up to 5 MB</p>
          {documentId && <p className="success-message" role="status">Document ready for questions.</p>}
        </form>

        <div className="divider"><span>THEN ASK</span></div>

        <form onSubmit={handleAsk} className="question-panel">
          <label htmlFor="question">Your question</label>
          <textarea id="question" rows="3" placeholder="What is this document about?" value={question} onChange={(event) => setQuestion(event.target.value)} />
          <div className="question-footer">
            <span className="hint">{documentId ? "Answers use your uploaded document." : "Upload a PDF to get started."}</span>
            <button type="submit" disabled={loading || !documentId}>Ask question <span aria-hidden="true">↗</span></button>
          </div>
        </form>

        {error && <p className="error-message" role="alert">{error}</p>}
        {answer && <section className="answer-panel" aria-live="polite"><span className="eyebrow">ANSWER</span><p>{answer}</p></section>}
      </section>
      <footer className="page-footer">Your questions are answered using the uploaded document.</footer>
    </main>
  );
}

export default PdfChat;
