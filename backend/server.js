/**
 * Main server file for Product & Buyer Management System Backend
 * This file sets up the Express server, database connection, and API routes
 */

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

const app = express();

// Middleware setup
// CORS middleware to allow cross-origin requests from frontend
app.use(cors());
// Parse JSON bodies
app.use(express.json());
// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Database connection setup
// Connect to MongoDB using environment variable or default local connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/product-buyer-db', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// API Routes setup
// Authentication routes for login and registration
app.use('/api/auth', require('./routes/auth'));
// Product management routes for CRUD operations and search
app.use('/api/products', require('./routes/products'));
// Buyer management routes for CRUD operations and search
app.use('/api/buyers', require('./routes/buyers'));

// Global error handling middleware
// Catches any errors that occur in the application
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Server configuration
// Start the server on the specified port or default to 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Export the app for testing purposes
module.exports = app;