// Vercel serverless entry point. The browser receives only the answer or a safe error.
const { askOpenAI } = require("../server/openai");

module.exports = async function handler(request, response) {
  if (request.method !== "POST") {
    return response.status(405).json({ error: { message: "Method not allowed." } });
  }

  try {
    const body = typeof request.body === "string" ? JSON.parse(request.body) : (request.body || {});
    return response.status(200).json(await askOpenAI(body));
  } catch {
    return response.status(500).json({ error: { message: "The AI request could not be completed." } });
  }
};
