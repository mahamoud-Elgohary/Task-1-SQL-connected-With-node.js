import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { pool } from "./db.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("UI"));  

app.use(bodyParser.urlencoded({ extended: true }));

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username === "root" && password === "1234") {
    res.redirect("/dashboard.html");
  } else {
    res.status(401).send("Unauthorized");
  }
});

app.get("/api/databases", async (req, res) => {
  const [rows] = await pool.query("SHOW DATABASES");
  res.json(rows);
});

app.post("/api/databases", async (req, res) => {
  const { dbname } = req.body;
  await pool.query(`CREATE DATABASE ${dbname}`);
  res.json({ message: `Database ${dbname} created.` });
});

app.post("/api/users", async (req, res) => {
  const { username, password } = req.body;
  await pool.query(`CREATE USER '${username}'@'localhost' IDENTIFIED BY '${password}'`);
  res.json({ message: `User ${username} created.` });
});

app.post("/api/tables", async (req, res) => {
  const { dbname, tablename } = req.body;
  await pool.query(`USE ${dbname}`);
  await pool.query(`CREATE TABLE ${tablename} (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100))`);
  res.json({ message: `Table ${tablename} created in ${dbname}.` });
});

app.listen(3000, () => console.log("🌐 Server running on http://localhost:3000"));
