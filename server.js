const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// Serve frontend files from task1 folder
app.use(express.static(path.join(__dirname, "task1")));

// Store submitted data in memory
let users = [];

// Serve homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "task1", "index.html"));
});

// Receive form data
app.post("/submit", (req, res) => {
  console.log("API HIT");
  console.log(req.body);

  // store data
  users.push(req.body);

  res.send("Data received successfully");
});

// Send stored data to frontend
app.get("/users", (req, res) => {
  res.json(users);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

