const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { URL } = require("node:url");
const { askAI } = require("./ai");

const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const PORT = Number(process.env.PORT || 3000);

if (typeof process.loadEnvFile === "function") {
  try { process.loadEnvFile(path.join(ROOT, ".env")); } catch { /* .env may be absent in a fresh checkout */ }
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
};

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, { "Content-Type": type });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 20_000) req.destroy();
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host}`);

  if (requestUrl.pathname === "/api/ai" && req.method === "POST") {
    try {
      const body = JSON.parse(await readBody(req));
      const fear = String(body.fear || "").trim();
      if (!fear) return send(res, 400, JSON.stringify({ error: { message: "Pick a fear first." } }));
      const answer = await askAI(fear);
      return send(res, 200, JSON.stringify({ answer }));
    } catch (error) {
      if (error?.error?.fix) console.error(error.error.fix);
      return send(res, 502, JSON.stringify({ error: { message: error.userMessage || error.error?.message || "Please check the internet and try again." } }));
    }
  }

  const requested = requestUrl.pathname === "/" ? "/index.html" : requestUrl.pathname;
  const filePath = path.normalize(path.join(PUBLIC, requested));
  if (!filePath.startsWith(PUBLIC) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    return send(res, 404, "Not found", "text/plain; charset=utf-8");
  }
  return send(res, 200, fs.readFileSync(filePath), MIME[path.extname(filePath)] || "application/octet-stream");
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Night Light is running at http://localhost:${PORT}`);
});
