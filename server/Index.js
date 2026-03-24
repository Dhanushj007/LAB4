const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Allows your React frontend to connect
app.use(express.json()); // Allows the server to read JSON data from requests

// In-memory data (This acts as your temporary database)
let tasks = [
  { id: 1, title: 'Learn Node.js', done: false },
  { id: 2, title: 'Build an Express API', done: true }
];

// GET: Basic Hello Route
app.get('/api/hello', (req, res) => {
  res.json({ message: "Hello from Express API 👋" });
});

// GET: Fetch all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// POST: Add a new task
app.post('/api/tasks', (req, res) => {
  const newTask = {
    id: Date.now(),
    title: req.body.title,
    done: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PATCH: Toggle task completion status
app.patch('/api/tasks/:id/toggle', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.done = !task.done;
    res.json(task);
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
})