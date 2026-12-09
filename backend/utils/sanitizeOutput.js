import sanitizeHtml from "sanitize-html";

const sanitizeOutput = (text) => {
    return sanitizeHtml(text, {
        allowedTags:[],
        allowedAttributes:{}
    }).trim();
};

export default  sanitizeOutput;