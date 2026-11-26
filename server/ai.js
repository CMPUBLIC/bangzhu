// Server-only MindDo key lookup and AI request helper.
// Requires Node.js 18+ for the built-in fetch API.

const fs = require("node:fs");
const path = require("node:path");

function loadDotEnv() {
  const envPath = path.resolve(__dirname, "..", ".env");
  if (!fs.existsSync(envPath)) return;

  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([^#=]+?)\s*=\s*(.*?)\s*$/);
    if (match && process.env[match[1]] === undefined) {
      process.env[match[1]] = match[2].replace(/^(["'])(.*)\1$/, "$2");
    }
  }
}

loadDotEnv();

let cachedKey;
let cachedExpiresAt = 0;

class MindDoError extends Error {
  constructor(message, fix) {
    super(message);
    this.name = "MindDoError";
    this.fix = fix;
  }
}

function cacheIsValid() {
  return cachedKey && Date.now() < cachedExpiresAt;
}

function clearCachedKey() {
  cachedKey = undefined;
  cachedExpiresAt = 0;
}

async function getKey({ forceRefresh = false } = {}) {
  if (!forceRefresh && cacheIsValid()) return cachedKey;

  const baseUrl = process.env.KEYGEN_URL;
  const token = process.env.KEYGEN_TOKEN;
  if (!baseUrl || !token || baseUrl === "paste-here" || token === "paste-here") {
    throw new MindDoError(
      "AI access is not configured yet.",
      "Fill in KEYGEN_URL and KEYGEN_TOKEN in .env."
    );
  }

  let response;
  try {
    response = await fetch(`${baseUrl.replace(/\/$/, "")}/api/lookup-key`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    });
  } catch (error) {
    throw new MindDoError(
      "AI access could not be reached.",
      `Check the MindDo connection: ${error.message}`
    );
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new MindDoError("AI access returned an invalid response.", "Check the MindDo lookup service response.");
  }

  if (!response.ok || payload.error) {
    throw new MindDoError(
      payload.error?.message || "AI access could not be authorized.",
      payload.error?.fix || "Check the MindDo credentials and lookup service."
    );
  }

  const expiresAt = Date.parse(payload.expiresAt);
  if (!payload.apiKey || !Number.isFinite(expiresAt)) {
    throw new MindDoError("AI access returned incomplete key data.", "Check that the response includes apiKey and expiresAt.");
  }

  cachedKey = payload.apiKey;
  cachedExpiresAt = expiresAt;
  return cachedKey;
}

function showMindDoError(error) {
  console.error(error.fix || "MindDo request failed.");
  return { error: { message: error.message } };
}

// Call this from the server route/controller. The page receives only the answer
// or the safe error message; it never receives the MindDo key.
async function askAI({ openAIUrl, body, headers = {} }) {
  let attemptedRefresh = false;

  while (true) {
    try {
      const apiKey = await getKey({ forceRefresh: attemptedRefresh });
      const response = await fetch(openAIUrl, {
        method: "POST",
        headers: { ...headers, Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if ((response.status === 401 || response.status === 403) && !attemptedRefresh) {
        clearCachedKey();
        attemptedRefresh = true;
        continue; // Ask MindDo for a new key, then retry OpenAI once.
      }

      const result = await response.json();
      if (!response.ok) return { error: { message: result.error?.message || "The AI request failed." } };
      return result;
    } catch (error) {
      if (error instanceof MindDoError) return showMindDoError(error);
      return { error: { message: "The AI request could not be completed." } };
    }
  }
}

module.exports = { getKey, askAI };
