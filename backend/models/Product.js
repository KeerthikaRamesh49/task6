/**
 * Product Model
 * Defines the schema for products in the inventory management system
 * Supports search functionality with text indexes on multiple fields
 */

const mongoose = require('mongoose');

// Product schema definition
const productSchema = new mongoose.Schema({
  // Product name
  name: {
    type: String,
    required: true,
    trim: true
  },
  // Detailed product description
  description: {
    type: String,
    required: true
  },
  // Product category for organization and filtering
  category: {
    type: String,
    required: true,
    trim: true
  },
  // Product price in dollars
  price: {
    type: Number,
    required: true,
    min: 0
  },
  // Available stock quantity
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  // URL to product image
  imageUrl: {
    type: String,
    trim: true
  },
  // Reference to the seller (User who created the product)
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // Array of tags for additional categorization and search
  tags: [{
    type: String,
    trim: true
  }],
  // Product availability status
  isActive: {
    type: Boolean,
    default: true
  },
  // Product creation timestamp
  createdAt: {
    type: Date,
    default: Date.now
  },
  // Product last update timestamp
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Pre-save middleware: Update the updatedAt field on every save
productSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Create text index for search functionality across multiple fields
productSchema.index({ name: 'text', description: 'text', category: 'text', tags: 'text' });

// Export the Product model
module.exports = mongoose.model('Product', productSchema);