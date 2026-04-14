const express = require('express');
const db = require('./db');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
const todoRoutes = require('./routes/todos');
app.use('/api/todos', todoRoutes);

// Health check
app.get('/', (req, res) => {
  res.send('MySQL To-Do API is running!');
});
app.get('/api/todos', (req, res) => {
  res.json(todos);
});


// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// Optional: Test DB connection on startup
(async () => {
  try {
    const connection = await db.getConnection();
    console.log('Connected to the MySQL database (via pool)!');
    connection.release();
  } catch (err) {
    console.error('Database connection failed:', err.message);
  }
})();
