const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3001;
const sampleFile = path.join(__dirname, "..", "data", "students.txt");

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "OK", module: "Day-21-Node-Basics" }));
  }

  if (req.url === "/students-file") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    if (fs.existsSync(sampleFile)) {
      return fs.createReadStream(sampleFile).pipe(res);
    }
    return res.end("Run node src/node-basics.js first to generate students.txt");
  }

  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Node.js HTTP Server Running. Try /health or /students-file");
});

server.listen(PORT, () => {
  console.log(`HTTP server listening at http://localhost:${PORT}`);
});
