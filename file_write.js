const fs = require("fs");
const http = require("http");
const path = require("path");

const port = Number(process.argv[2]) || 3000;
const dataFile = path.join(process.cwd(), "data.json");

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
  });
  res.end(JSON.stringify(payload));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });

    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/data") {
    try {
      const payload = await readJson(req);
      fs.writeFile(dataFile, JSON.stringify(payload, null, 2), "utf8", (error) => {
        if (error) {
          sendJson(res, 500, { error: "Failed to write data.json" });
          return;
        }

        sendJson(res, 200, { ok: true });
      });
    } catch {
      sendJson(res, 400, { error: "Invalid JSON" });
    }
    return;
  }

  sendJson(res, 404, { error: "Not found" });
});

server.listen(port);
