// The only file that asks OpenAI questions. It never sends the key to the page.
const fs = require("node:fs");
const path = require("node:path");
const { getKey } = require("./ai");

const root = path.resolve(__dirname, "..");
const brief = fs.readFileSync(path.join(root, "BRIEF.md"), "utf8");
const notes = fs.readFileSync(path.join(root, "NOTES.md"), "utf8");
const model = notes.match(/Available OpenAI model with [^:]+: `([^`]+)`/)?.[1] || "gpt-5.6-luna";

function promptFor(action, text, question) {
  if (action === "summarize") {
    return `Summarize the important points in this student's class note. Start with the answer, then explain briefly.\n\n${text}`;
  }
  if (action === "answer") {
    return `Answer this student's question using the class note as context. Start with the answer, then explain. If the answer needs current or authoritative facts you cannot verify, say so and recommend asking a teacher or checking an official source.\n\nQuestion: ${question}\n\nClass note: ${text}`;
  }
  return `Organize this student's class note into clear headings and short bullet points. Preserve uncertainty instead of inventing facts. Start with the organized result, then briefly explain what you changed.\n\n${text}`;
}

function safeMindDoError(error) {
  console.error(error.fix || "MindDo request failed.");
  return { error: { message: error.message } };
}

async function askOpenAI({ action = "organize", text = "", question = "" }) {
  let refreshed = false;
  while (true) {
    try {
      const apiKey = await getKey({ forceRefresh: refreshed });
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: brief },
            { role: "user", content: promptFor(action, text, question) },
          ],
        }),
      });

      if ((response.status === 401 || response.status === 403) && !refreshed) {
        refreshed = true;
        continue;
      }

      const result = await response.json();
      if (!response.ok) return { error: { message: "The AI could not answer right now. Please check the internet and try again." } };
      return { answer: result.choices?.[0]?.message?.content || "The AI returned no answer." };
    } catch (error) {
      if (error.fix && error.message) return safeMindDoError(error);
      return { error: { message: "The AI could not answer right now. Please check the internet and try again." } };
    }
  }
}

module.exports = { askOpenAI };
