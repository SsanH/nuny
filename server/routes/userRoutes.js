const express = require('express');
const UserController = require('../controllers/UserController');

const router = express.Router();

// User registration and management routes
router.post('/', UserController.createUser);           // POST /api/users
router.get('/:id', UserController.getUserById);        // GET /api/users/:id
router.patch('/:id', UserController.updateUser);       // PATCH /api/users/:id
router.delete('/:id', UserController.deleteUser);      // DELETE /api/users/:id

module.exports = router;