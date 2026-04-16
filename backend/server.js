import express from "express";
import pkg from "pg";
import cors from "cors";

const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(express.json());

// 🔌 DB CONNECTION
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "projecthub",
  password: "YOUR_PASSWORD",
  port: 5432,
});

// 🔐 LOGIN API
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query(
      "SELECT * FROM users WHERE email=$1 AND password=$2",
      [email, password]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const user = result.rows[0];

    res.json({
      role: user.role,
      name: user.name,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📝 REGISTER API
app.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4) RETURNING *",
      [name, email, password, role]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});