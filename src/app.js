const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());

// MongoDB Connection Logic
const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017/tasksdb';
mongoose.connect(mongoUrl)
  .then(() => console.log("Connected to MongoDB successfully"))
  .catch(err => console.error("MongoDB connection error:", err));

const tasksRouter = require('./routes/tasks');

app.get('/', (req, res) => {
  res.json({ message: "Task Manager API running (Lab 5 - Deployed)" });
});

app.use('/tasks', tasksRouter);

if (require.main === module) {
  app.listen(3000, () => console.log("API running on port 3000"));
}

module.exports = app;

// CI test change tracker
console.log("Testing CI/CD with Docker Compose Deployment");