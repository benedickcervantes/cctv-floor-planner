// Local static server for CCTV Floor Planner (PDF.js needs http://, not file://)
// Usage: npm start   →  http://localhost:8765/
const http = require("http");
const fs = require("fs");
const path = require("path");

const port = Number(process.env.PORT) || 8765;
const root = path.resolve(__dirname, "public");

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".pdf": "application/pdf",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".map": "application/json"
};

function send(res, status, body, type) {
  res.writeHead(status, { "Content-Type": type || "text/plain; charset=utf-8" });
  res.end(body);
}

const server = http.createServer(function (req, res) {
  let urlPath = decodeURIComponent((req.url || "/").split("?")[0]);

  // Legacy bookmark from older local URL
  if (urlPath === "/CCTV-Sample-Location.html") {
    res.writeHead(302, { Location: "/" });
    res.end();
    return;
  }

  if (urlPath === "/" || urlPath === "") {
    urlPath = "/index.html";
  }

  // Strip leading slashes so path.join never treats URL as drive-absolute on Windows
  const rel = urlPath.replace(/^\/+/, "").replace(/\\/g, "/");
  const filePath = path.resolve(root, rel);

  if (!filePath.startsWith(root + path.sep) && filePath !== root) {
    send(res, 403, "Forbidden");
    return;
  }

  fs.readFile(filePath, function (err, data) {
    if (err) {
      send(res, 404, "Not found: " + urlPath);
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    send(res, 200, data, types[ext] || "application/octet-stream");
  });
});

server.listen(port, function () {
  console.log("");
  console.log("CCTV Floor Plan server running.");
  console.log("Open: http://localhost:" + port + "/");
  console.log("Public root: " + root);
  console.log("Press Ctrl+C to stop.");
  console.log("");
});
