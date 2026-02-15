/**
 * Buyer Model
 * Defines the schema for buyer/customer information in the system
 * Tracks purchase history and supports search functionality
 */

const mongoose = require('mongoose');

// Buyer schema definition
const buyerSchema = new mongoose.Schema({
  // Buyer's full name
  name: {
    type: String,
    required: true,
    trim: true
  },
  // Buyer's email address (unique identifier)
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  // Buyer's phone number
  phone: {
    type: String,
    trim: true
  },
  // Buyer's address information
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  // Buyer's company name
  company: {
    type: String,
    trim: true
  },
  // Purchase history array containing all transactions
  purchaseHistory: [{
    // Reference to the purchased product
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    // Quantity purchased
    quantity: Number,
    // Date of purchase
    purchaseDate: {
      type: Date,
      default: Date.now
    },
    // Total amount spent on this purchase
    totalAmount: Number
  }],
  // Total amount spent by buyer across all purchases
  totalSpent: {
    type: Number,
    default: 0
  },
  // Buyer account status (active/inactive)
  isActive: {
    type: Boolean,
    default: true
  },
  // Account creation timestamp
  createdAt: {
    type: Date,
    default: Date.now
  },
  // Account last update timestamp
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Pre-save middleware: Update the updatedAt field on every save
buyerSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Create text index for search functionality across name, email, and company fields
buyerSchema.index({ name: 'text', email: 'text', company: 'text' });

// Export the Buyer model
module.exports = mongoose.model('Buyer', buyerSchema);