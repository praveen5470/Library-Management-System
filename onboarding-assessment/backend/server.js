/*
  Express server for onboarding assessment
  - Ports and CORS origin are configurable via .env
  - Routes are separated under routes/ and controllers/
  - Error handling middleware ensures consistent responses
*/

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();

// Configuration
const PORT = process.env.PORT || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

// Middlewares
app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple request logger (development)
app.use((req, _res, next) => {
  const nowIso = new Date().toISOString();
  console.log(`[${nowIso}] ${req.method} ${req.url}`);
  next();
});

// Health route
app.get('/', (_req, res) => {
  return res.status(200).json({ message: 'Backend running' });
});

// Routes
const apiRouter = require('./routes');
app.use('/api', apiRouter);

// 404 handler
app.use((req, res, _next) => {
  return res.status(404).json({ error: 'Not Found', path: req.originalUrl });
});

// Error handler
app.use((err, _req, res, _next) => {
  const correlationId = Math.random().toString(36).slice(2);
  console.error('Error (correlationId=' + correlationId + '):', err);
  const status = err.status || 500;
  return res.status(status).json({
    error: err.message || 'Internal Server Error',
    correlationId,
  });
});

app.listen(PORT, () => {
  // Ensure data directory exists
  const dataDir = path.join(__dirname, 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  console.log(`Backend listening on http://localhost:${PORT}`);
});