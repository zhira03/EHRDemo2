const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/authMiddleware');
const User = require('../models/User');

// Get all users by role
router.get('/by-role/:role', auth, async (req, res) => {
  try {
    const users = await User.find({ role: req.params.role }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
});

// Search users
router.get('/search', auth, async (req, res) => {
  try {
    const { q, role } = req.query;
    let query = { $or: [
      { name: { $regex: q, $options: 'i' } },
      { email: { $regex: q, $options: 'i' } }
    ]};

    if (role) {
      query.role = role;
    }

    const users = await User.find(query).select('-password').limit(10);
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error searching users', error: error.message });
  }
});

// Get user profile
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user', error: error.message });
  }
});

module.exports = router;
