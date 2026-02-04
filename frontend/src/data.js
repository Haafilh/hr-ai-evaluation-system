const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "hr_ai_system"
});

db.connect(err => {
  if (err) {
    console.error("Database error:", err);
    return;
  }
  console.log("MySQL Connected");
});

// API Route
app.get("/candidates", (req, res) => {
  const query = `
    SELECT 
      c.id,
      c.name,
      c.experience,
      r.total_score
    FROM candidates c
    LEFT JOIN rankings r ON c.id = r.candidate_id
    ORDER BY r.total_score DESC
  `;

  db.query(query, (err, results) => {
    if (err) {
      res.status(500).send(err);
      return;
    }
    res.json(results);
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
