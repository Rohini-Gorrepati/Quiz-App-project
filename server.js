const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // serves index.html etc.

const db = mysql.createConnection({
  host: "localhost",
  user: "root",        // change if needed
  password: "",        // add password if your MySQL has one
  database: "quiz_app"
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected!");
});

// Get all quiz questions
app.get("/questions", (req, res) => {
  db.query("SELECT * FROM questions", (err, result) => {
    if (err) throw err;
    res.send(result);
  });
});

// Save score to leaderboard
app.post("/score", (req, res) => {
  const { name, score } = req.body;
  db.query("INSERT INTO leaderboard (name, score) VALUES (?, ?)", [name, score], err => {
    if (err) throw err;
    res.send({ message: "Score saved!" });
  });
});

// Get top scores
app.get("/leaderboard", (req, res) => {
  db.query("SELECT name, score FROM leaderboard ORDER BY score DESC LIMIT 10", (err, result) => {
    if (err) throw err;
    res.send(result);
  });
});

app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
