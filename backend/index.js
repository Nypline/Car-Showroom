const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "showroom_db",
});

app.get("/api/cars", (req, res) => {
  db.query("SELECT * FROM cars ORDER BY id DESC", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

app.post("/api/cars", (req, res) => {
  const { name, brand, price, year } = req.body;
  const sql = "INSERT INTO cars (name, brand, price, year) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, brand, price, year], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true, id: result.insertId });
  });
});

app.put("/api/cars/:id", (req, res) => {
  const { name, brand, price, year } = req.body;
  const sql = "UPDATE cars SET name=?, brand=?, price=?, year=? WHERE id=?";
  db.query(sql, [name, brand, price, year, req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

app.delete("/api/cars/:id", (req, res) => {
  db.query("DELETE FROM cars WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

app.listen(5000, () => console.log("Server Sesi 2 Ready di Port 5000"));
