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

function readRequestJson(req) {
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

function readDataFile(callback) {
  fs.readFile(dataFile, "utf8", (error, content) => {
    if (error) {
      callback(error);
      return;
    }

    try {
      callback(null, JSON.parse(content));
    } catch {
      callback(new Error("INVALID_FILE_JSON"));
    }
  });
}

const server = http.createServer(async (req, res) => {
  const match = req.url.match(/^\/data\/([^/]+)$/);

  if (req.method === "PUT" && match) {
    try {
      const payload = await readRequestJson(req);
      const id = Number(match[1]);

      readDataFile((error, items) => {
        if (error) {
          sendJson(res, 500, { error: "Failed to read data.json" });
          return;
        }

        if (!Array.isArray(items)) {
          sendJson(res, 500, { error: "data.json must contain an array" });
          return;
        }

        const index = items.findIndex((item) => Number(item.id) === id);
        if (index === -1) {
          sendJson(res, 404, { error: "Item not found" });
          return;
        }

        items[index] = { ...items[index], ...payload };

        fs.writeFile(dataFile, JSON.stringify(items, null, 2), "utf8", (writeError) => {
          if (writeError) {
            sendJson(res, 500, { error: "Failed to write data.json" });
            return;
          }

          sendJson(res, 200, items[index]);
        });
      });
    } catch {
      sendJson(res, 400, { error: "Invalid JSON" });
    }
    return;
  }

  sendJson(res, 404, { error: "Not found" });
});

server.listen(port);
