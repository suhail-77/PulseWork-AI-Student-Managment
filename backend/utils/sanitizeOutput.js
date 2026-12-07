import sanitizeHtml from "sanitize-html";

export const sanitizeOutput = (text) => {
  if (typeof text !== "string") return "";
  return sanitizeHtml(text, {
    allowedTags: [],
    allowedAttributes: {},
  }).trim();
};

export default sanitizeOutput;
