const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mysql = require("mysql2");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err.message);
    return;
  }
  console.log("Connected to MySQL");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/about", (req, res) => {
  res.json({
    name: "Ngô Viết Trọng Trung",
    studentId: "2251220001",
    class: "22CT3",
    appName: process.env.APP_NAME,
  });
});

app.get("/api/notes", (req, res) => {
  const sql = "SELECT * FROM notes ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required" });
  }

  const sql = "INSERT INTO notes (title, content) VALUES (?, ?)";
  db.query(sql, [title, content], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.status(201).json({
      message: "Note created successfully",
      id: result.insertId,
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});