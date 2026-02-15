/**
 * Buyer Routes
 * Handles CRUD operations for buyers with search, filtering, and pagination
 * Includes role-based access control (admin and seller only)
 */

const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult, query } = require('express-validator');
const Buyer = require('../models/Buyer');

const router = express.Router();

// Middleware: Authenticate JWT token
const authenticate = (req, res, next) => {
  // Extract token from Authorization header
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    // Verify and decode JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Middleware: Authorize based on user roles
const authorize = (...roles) => {
  return (req, res, next) => {
    // Check if user's role is in the allowed roles list
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};

// GET /api/buyers - Get all buyers with search and filters (admin and seller only)
router.get('/', authenticate, authorize('admin', 'seller'), [
  // Query parameter validation using express-validator
  query('search').optional().isString(),
  query('city').optional().isString(),
  query('state').optional().isString(),
  query('country').optional().isString(),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 })
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Extract query parameters with defaults
    const {
      search,
      city,
      state,
      country,
      page = 1,
      limit = 10
    } = req.query;

    // Base query: only active buyers
    let query = { isActive: true };

    // Add text search if provided (uses MongoDB text index)
    if (search) {
      query.$text = { $search: search };
    }

    // Add location-based filters using regex for case-insensitive matching
    if (city) {
      query['address.city'] = new RegExp(city, 'i');
    }
    if (state) {
      query['address.state'] = new RegExp(state, 'i');
    }
    if (country) {
      query['address.country'] = new RegExp(country, 'i');
    }

    // Calculate pagination offset
    const skip = (page - 1) * limit;

    // Execute query with sorting and pagination
    const buyers = await Buyer.find(query)
      .sort({ createdAt: -1 }) // Sort by newest first
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count for pagination info
    const total = await Buyer.countDocuments(query);

    // Return buyers with pagination metadata
    res.json({
      buyers,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single buyer
router.get('/:id', authenticate, authorize('admin', 'seller'), async (req, res) => {
  try {
    const buyer = await Buyer.findById(req.params.id);

    if (!buyer) {
      return res.status(404).json({ message: 'Buyer not found' });
    }

    res.json(buyer);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create buyer
router.post('/', authenticate, authorize('admin', 'seller'), [
  // Validate required fields with express-validator
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('phone').optional().isMobilePhone().withMessage('Please provide a valid phone number')
], async (req, res) => {
  try {
    // Check for validation errors from express-validator
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email } = req.body;

    // Prevent duplicate buyers by checking email uniqueness
    const existingBuyer = await Buyer.findOne({ email });
    if (existingBuyer) {
      return res.status(400).json({ message: 'Buyer with this email already exists' });
    }

    // Create new buyer instance with request data
    const buyer = new Buyer(req.body);
    await buyer.save();

    // Return success response with created buyer data
    res.status(201).json({
      message: 'Buyer created successfully',
      buyer
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update buyer
router.put('/:id', authenticate, authorize('admin', 'seller'), [
  // Validate optional fields for updates (only validate if provided)
  body('name').optional().trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').optional().isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('phone').optional().isMobilePhone().withMessage('Please provide a valid phone number')
], async (req, res) => {
  try {
    // Check for validation errors from express-validator
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Find existing buyer by ID
    const buyer = await Buyer.findById(req.params.id);
    if (!buyer) {
      return res.status(404).json({ message: 'Buyer not found' });
    }

    // Ensure email uniqueness only if email is being changed
    if (req.body.email && req.body.email !== buyer.email) {
      const existingBuyer = await Buyer.findOne({ email: req.body.email });
      if (existingBuyer) {
        return res.status(400).json({ message: 'Email already in use' });
      }
    }

    // Update buyer with new data using Object.assign for safe merging
    Object.assign(buyer, req.body);
    await buyer.save();

    // Return success response with updated buyer data
    res.json({
      message: 'Buyer updated successfully',
      buyer
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete buyer
router.delete('/:id', authenticate, authorize('admin', 'seller'), async (req, res) => {
  try {
    // Find buyer to ensure it exists before deletion
    const buyer = await Buyer.findById(req.params.id);
    if (!buyer) {
      return res.status(404).json({ message: 'Buyer not found' });
    }

    // Delete buyer using findByIdAndDelete for atomic operation
    await Buyer.findByIdAndDelete(req.params.id);

    // Return success confirmation
    res.json({ message: 'Buyer deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;