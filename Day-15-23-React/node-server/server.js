const http = require("http");

const students = [
  { studentId: 1, studentName: "Aarav Rao", department: "CSE", marks: 91.5 },
  { studentId: 2, studentName: "Diya Nair", department: "ECE", marks: 86.0 }
];

http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(students));
}).listen(3001, () => console.log("Node JSON server running at http://localhost:3001"));
