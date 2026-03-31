const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mysql = require("mysql2");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  charset: "utf8mb4",
};

const pool = mysql.createPool({
  ...dbConfig,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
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
  pool.query(sql, (err, results) => {
    if (err) {
      console.error("GET /api/notes error:", err.message);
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
  pool.query(sql, [title, content], (err, result) => {
    if (err) {
      console.error("POST /api/notes error:", err.message);
      return res.status(500).json({ error: err.message });
    }

    res.status(201).json({
      message: "Note created successfully",
      id: result.insertId,
    });
  });
});

pool.getConnection((err, connection) => {
  if (err) {
    console.error("Initial database connection failed:", err.message);
  } else {
    console.log("Connected to MySQL");
    connection.release();
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});