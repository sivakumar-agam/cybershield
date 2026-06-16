require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const pagespeedRoutes = require('./routes/pagespeed');
const reconRoutes = require('./routes/recon');

app.use('/api/pagespeed', pagespeedRoutes);
app.use('/api/recon', reconRoutes);
// Basic Route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the API' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
