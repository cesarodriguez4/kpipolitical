const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API info endpoint
app.get('/api/info', (req, res) => {
  res.json({
    name: 'KPI Political Insights',
    version: '1.0.0',
    description: 'Political Ad Intelligence Platform'
  });
});

// Serve index.html for all other routes (SPA-style)
// Express 5 requires named wildcard parameters
app.get('/{*splat}', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Only start server if not in test mode
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 KPI Political server running at http://localhost:${PORT}`);
  });
}

module.exports = app;

