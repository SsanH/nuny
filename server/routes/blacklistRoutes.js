const express = require('express');
const BlacklistController = require('../controllers/BlacklistController');

const router = express.Router();

// Blacklist routes
router.post('/', BlacklistController.addToBlacklist);           // POST /api/blacklist
router.delete('/:id', BlacklistController.removeFromBlacklist); // DELETE /api/blacklist/:id
router.get('/', BlacklistController.getBlacklist);              // GET /api/blacklist (for testing)

module.exports = router;