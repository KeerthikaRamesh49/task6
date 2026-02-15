/**
 * User Model
 * Defines the schema for user accounts in the system
 * Supports role-based access control with admin, seller, and buyer roles
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// User schema definition
const userSchema = new mongoose.Schema({
  // User's full name
  name: {
    type: String,
    required: true,
    trim: true
  },
  // User's email address (unique identifier)
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  // Hashed password for authentication
  password: {
    type: String,
    required: true
  },
  // User role for authorization (admin, seller, buyer)
  role: {
    type: String,
    enum: ['admin', 'seller', 'buyer'],
    default: 'buyer'
  },
  // Account status (active/inactive)
  isActive: {
    type: Boolean,
    default: true
  },
  // Account creation timestamp
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Pre-save middleware: Hash password before saving to database
userSchema.pre('save', async function(next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified('password')) return next();

  try {
    // Generate salt for password hashing
    const salt = await bcrypt.genSalt(10);
    // Hash the password with the salt
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Instance method: Compare candidate password with stored hash
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Pre-save middleware: Update the updatedAt field on every save
userSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Export the User model
module.exports = mongoose.model('User', userSchema);