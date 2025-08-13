const express = require('express');
const UserController = require('../controllers/UserController');

const router = express.Router();

// Authentication route
router.post('/', UserController.authenticateUser);     // POST /api/tokens

module.exports = router;