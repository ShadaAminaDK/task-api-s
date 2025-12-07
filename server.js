const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

//POST /api/tasks title, description, priority 
//generate id automanticcaly Date.now()
//status pending
//store new task in data/tasks.json
app.post("/api/tasks", (req, res) => {
  const{title, description, priority} = req.body;
  const task = {
    id: Date.now(),
    title,
    description,
    priority,
    status: "pending"
  };
  res.json(task);
});

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
}); 

//output
app.get("/api/tasks", (req, res) => {
  res.json(tasks);})