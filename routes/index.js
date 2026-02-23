const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const userController = require('../controllers/userController');
const authenticateToken = require('../middleware/auth');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout);

router.get('/balance', authenticateToken, userController.getBalance);
router.get('/profile', authenticateToken, userController.getProfile);

module.exports = router;
