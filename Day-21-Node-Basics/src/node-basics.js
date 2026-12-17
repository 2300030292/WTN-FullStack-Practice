const fs = require("fs");
const path = require("path");
const { Readable } = require("stream");

// 1. Buffer operations
const buf = Buffer.from("Wipro TalentNext - Node.js Basics", "utf8");
console.log("Buffer length (bytes):", buf.length);
console.log("Buffer as UTF-8:", buf.toString("utf8"));

// 2. File System (fs) write & read
const dataDir = path.join(__dirname, "data");
const sampleFile = path.join(dataDir, "students.txt");
fs.mkdirSync(dataDir, { recursive: true });
fs.writeFileSync(sampleFile, "101, Aarav Rao, CSE\n102, Diya Nair, ECE\n103, Karthik Reddy, IT\n", "utf8");
console.log("Read from fs:", fs.readFileSync(sampleFile, "utf8").trim());

// 3. Streams (Readable -> Writable file stream)
const readable = Readable.from(["Stream Line 1: Buffer & Stream Demo\n", "Stream Line 2: Completed\n"]);
const writable = fs.createWriteStream(path.join(dataDir, "stream-output.txt"));
readable.pipe(writable).on("finish", () => {
  console.log("Stream write finished.");
});
