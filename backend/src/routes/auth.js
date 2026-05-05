const express = require('express');
const router = express.Router();
const { register, login, forgotPassword, getProfile } = require('../controllers/authController');
const { authenticateToken } = require('../middlewares/auth');

// Authentication routes
router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.get('/profile', authenticateToken, getProfile);

module.exports = router;
