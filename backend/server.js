const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Mock data
let colleges = [
  { id: 1, name: "IIT Delhi", location: "Delhi", fees: 200000, rating: 4.8, placement: 95 },
  { id: 2, name: "IIT Bombay", location: "Mumbai", fees: 220000, rating: 4.9, placement: 97 },
  { id: 3, name: "NIT Trichy", location: "Tamil Nadu", fees: 150000, rating: 4.5, placement: 90 }
];

// 🔍 List + Search
app.get("/colleges", (req, res) => {
  const { search } = req.query;
  let result = colleges;

  if (search) {
    result = colleges.filter(c =>
      c.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(result);
});

// 🏫 Detail
app.get("/colleges/:id", (req, res) => {
  const college = colleges.find(c => c.id == req.params.id);
  res.json(college);
});

// ⚖️ Compare
app.post("/compare", (req, res) => {
  const ids = req.body;

  console.log("Received IDs:", ids);

  if (!Array.isArray(ids)) {
    return res.status(400).send("Invalid data");
  }

  const result = colleges.filter((c) => ids.includes(c.id));

  res.json(result);
});

// 🔐 Auth (Auto-register login)
let users = [];

app.post("/register", (req, res) => {
  users.push(req.body);
  res.send("Registered");
});

// ✅ FIXED LOGIN (AUTO WORKING)
app.post("/login", (req, res) => {
  let user = users.find(u => u.email === req.body.email);

  if (!user) {
    user = { email: req.body.email };
    users.push(user);
  }

  res.json({ token: user.email });
});

// 🚀 Start server
app.listen(5000, () => console.log("Backend running on port 5000"));