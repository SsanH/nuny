const blacklistService = require('../services/BlacklistService');

class BlacklistController {
  // POST /api/blacklist - Add URL to blacklist
  static async addToBlacklist(req, res) {
    try {
      const { url } = req.body;

      // Validate required fields
      if (!url) {
        return res.status(400).json({ 
          error: 'Missing required field: url' 
        });
      }

      // Validate URL format
      const urlRegex = /^https?:\/\/.+/;
      if (!urlRegex.test(url)) {
        return res.status(400).json({ 
          error: 'Invalid URL format' 
        });
      }

      const result = await blacklistService.addToBlacklist(url);
      res.status(201).json(result);
    } catch (error) {
      console.error('Error adding to blacklist:', error);
      if (error.message === 'Failed to add URL to blacklist') {
        res.status(502).json({ error: 'Unable to communicate with blacklist service' });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }

  // DELETE /api/blacklist/:id - Remove URL from blacklist
  static async removeFromBlacklist(req, res) {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({ 
          error: 'Blacklist entry ID is required' 
        });
      }

      await blacklistService.removeFromBlacklist(id);
      res.status(204).send();
    } catch (error) {
      console.error('Error removing from blacklist:', error);
      if (error.message === 'Failed to remove URL from blacklist') {
        res.status(502).json({ error: 'Unable to communicate with blacklist service' });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }

  // GET /api/blacklist - Get all blacklisted URLs (for testing/admin purposes)
  static async getBlacklist(req, res) {
    try {
      // Blacklist is maintained by Exercise 2 server; listing is not supported here
      // Return empty list to keep route available for testing purposes
      res.status(200).json([]);
    } catch (error) {
      console.error('Error getting blacklist:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

module.exports = BlacklistController;