import getGeminiClient from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

const formatTasksForPrompt = (tasks) => {
  return tasks
    .map((task, idx) => {
      if (typeof task === "string") {
        return `${idx + 1}. ${task.trim()}`;
      }
      if (task && typeof task === "object") {
        const title = task.title || "Untitled";
        const status = task.status ? ` [${task.status}]` : "";
        const desc = task.description ? ` - ${task.description}` : "";
        return `${idx + 1}. ${title}${status}${desc}`;
      }
      return "";
    })
    .filter(Boolean)
    .join("\n");
};

export const summarizeTasks = async (req, res, next) => {
  try {
    const { tasks, taskText } = req.body || {};

    let contentToSummarize = "";
    if (Array.isArray(tasks) && tasks.length > 0) {
      contentToSummarize = formatTasksForPrompt(tasks);
    } else if (typeof taskText === "string" && taskText.trim()) {
      contentToSummarize = taskText.trim();
    }

    if (!contentToSummarize) {
      return res.status(400).json({
        success: false,
        message: "Provide a non-empty tasks array or taskText string to summarize.",
      });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        success: false,
        message: "GEMINI_API_KEY is not configured on the server.",
      });
    }

    const prompt = [
      "Summarize the following tasks concisely into key priorities, current status breakdown, and next recommended actions. Return plain text without HTML.",
      "",
      contentToSummarize,
    ].join("\n");

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    const summary = sanitizeOutput(response?.text || "");
    return res.status(200).json({ success: true, summary });
  } catch (err) {
    next(err);
  }
};
