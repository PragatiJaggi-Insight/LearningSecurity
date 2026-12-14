// Legacy search endpoint kept for the Day 4 code-scanning demo - intentionally vulnerable. Do NOT copy.
const express = require('express');
const { exec } = require('child_process');

const app = express();

// Untrusted input (req.query.q) is concatenated into a shell command - command injection.
app.get('/tasks/search-legacy', (req, res) => {
  exec('git log --grep=' + req.query.q, (err, stdout) => {
    if (err) return res.status(500).send('error');
    res.type('text/plain').send(stdout);
  });
});

module.exports = app;
