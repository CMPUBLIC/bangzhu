const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { askOpenAI } = require("./openai");

const root = path.resolve(__dirname, "..");
const publicDir = path.join(root, "public");
const port = Number(process.env.PORT || 3000);
const types = { ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".html": "text/html; charset=utf-8" };

function send(response, status, data, type = "application/json; charset=utf-8") {
  response.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store" });
  response.end(type.startsWith("application/json") ? JSON.stringify(data) : data);
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) reject(new Error("Request too large"));
    });
    request.on("end", () => resolve(body));
    request.on("error", reject);
  });
}

const server = http.createServer(async (request, response) => {
  try {
    if (request.method === "POST" && request.url === "/api/ask") {
      const input = JSON.parse(await readBody(request));
      return send(response, 200, await askOpenAI(input));
    }

    if (request.method !== "GET") return send(response, 405, { error: { message: "Method not allowed." } });
    const requested = request.url === "/" ? "/index.html" : request.url;
    const filePath = path.normalize(path.join(publicDir, requested));
    if (!filePath.startsWith(publicDir)) return send(response, 404, { error: { message: "Not found." } });
    const file = fs.readFileSync(filePath);
    return send(response, 200, file, types[path.extname(filePath)] || "text/plain; charset=utf-8");
  } catch (error) {
    return send(response, error instanceof SyntaxError ? 400 : 500, { error: { message: "The request could not be completed." } });
  }
});

server.listen(port, "127.0.0.1", () => console.log(`帮助 is running at http://127.0.0.1:${port}`));
