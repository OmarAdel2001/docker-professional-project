const express = require('express');
const healthRouter = require('../routes/health');
const usersRouter = require('../routes/users');

const app = express();

app.use(express.json());

// Routes
app.use('/health', healthRouter);
app.use('/users', usersRouter);

// Global error handler (simple)
app.use((err, req, res, next) => {
  console.error(err); // log for debugging
  res.status(500).json({ error: 'Internal Server Error' });
});

module.exports = app;

