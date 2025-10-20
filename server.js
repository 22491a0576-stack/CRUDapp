const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

let todos = []; // temporary storage

// CREATE
app.post("/create", (req, res) => {
  const { task } = req.body;
  const newTodo = { id: Date.now(), task };
  todos.push(newTodo);
  res.json(todos);
});

// READ
app.get("/read", (req, res) => {
  res.json(todos);
});

// UPDATE
app.put("/update/:id", (req, res) => {
  const { id } = req.params;
  const { task } = req.body;
  todos = todos.map(t => (t.id == id ? { ...t, task } : t));
  res.json(todos);
});

// DELETE
app.delete("/delete/:id", (req, res) => {
  const { id } = req.params;
  todos = todos.filter(t => t.id != id);
  res.json(todos);
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));
