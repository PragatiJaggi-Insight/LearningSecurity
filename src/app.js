// Day 4 lab app - intentionally vulnerable route for the CodeQL demo. Do NOT copy.
const express = require('express');
const { getTaskHistory } = require('./security-practice');

const app = express();

// Untrusted input (req.query.taskId) flows straight into a shell command - command injection.
app.get('/tasks/history', (req, res) => {
  getTaskHistory(req.query.taskId, (err, stdout) => {
    if (err) return res.status(500).send('error');
    res.type('text/plain').send(stdout);
  });
});

module.exports = app;
