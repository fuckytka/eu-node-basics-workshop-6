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
  const match = req.url.match(/^\/data\/([^/]+)$/);

  if (req.method === "DELETE" && match) {
    const id = Number(match[1]);

    fs.readFile(dataFile, "utf8", (error, content) => {
      if (error) {
        sendJson(res, 500, { error: "Failed to read data.json" });
        return;
      }

      let items;
      try {
        items = JSON.parse(content);
      } catch {
        sendJson(res, 400, { error: "Invalid JSON in data.json" });
        return;
      }

      if (!Array.isArray(items)) {
        sendJson(res, 400, { error: "data.json must contain an array" });
        return;
      }

      const filtered = items.filter((item) => Number(item.id) !== id);
      if (filtered.length === items.length) {
        sendJson(res, 404, { error: "Item not found" });
        return;
      }

      fs.writeFile(dataFile, JSON.stringify(filtered, null, 2), "utf8", (writeError) => {
        if (writeError) {
          sendJson(res, 500, { error: "Failed to write data.json" });
          return;
        }

        sendJson(res, 200, { ok: true });
      });
    });
    return;
  }

  sendJson(res, 404, { error: "Not found" });
});

server.listen(port);
