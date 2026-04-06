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

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/data") {
    fs.readFile(dataFile, "utf8", (error, content) => {
      if (error) {
        sendJson(res, 500, { error: "Failed to read data.json" });
        return;
      }

      try {
        sendJson(res, 200, JSON.parse(content));
      } catch {
        sendJson(res, 400, { error: "Invalid JSON in data.json" });
      }
    });
    return;
  }

  sendJson(res, 404, { error: "Not found" });
});

server.listen(port);
