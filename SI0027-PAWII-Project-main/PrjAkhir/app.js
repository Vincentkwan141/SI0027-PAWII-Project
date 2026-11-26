// app.js
const express = require('express');
const path = require('path');
const app = express();
const coffeeRoutes = require('./Routes/coffeeRoutes');
const errorHandler = require('./Middlewares/errorHandler'); // Load Error Handler

const PORT = process.env.PORT || 3000;

// Middleware parsing JSON
app.use(express.json());

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Main API Route
app.use('/api/coffees', coffeeRoutes);

// 404 Route Handling (Jika route tidak ditemukan)
app.use((req, res, next) => {
  const error = new Error('Endpoint tidak ditemukan');
  error.statusCode = 404;
  next(error);
});

// Centralized Error Handling Middleware (Harus diletakkan di akhir)
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});