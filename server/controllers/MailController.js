const Mail = require('../models/Mail');
const User = require('../models/User');
const blacklistService = require('../services/BlacklistService');

class MailController {
  // GET /api/mails - Get mails for user (last 50)
  static async getMails(req, res) {
    try {
      // In a real app, this would come from authentication middleware
      const userId = req.headers['user-id'];
      
      if (!userId) {
        return res.status(401).json({ error: 'User ID required in headers' });
      }

      const mails = await Mail.find({
        $and: [
          { isDeleted: false },
          { $or: [{ fromUserId: userId }, { toUserId: userId }] }
        ]
      })
        .sort({ createdAt: -1 })
        .limit(50)
        .lean();
      res.status(200).json(
        mails.map((m) => ({
          id: m._id.toString(),
          fromUserId: m.fromUserId.toString(),
          toUserId: m.toUserId.toString(),
          subject: m.subject,
          body: m.body,
          labels: m.labels,
          isRead: m.isRead,
          isStarred: m.isStarred,
          isDeleted: m.isDeleted,
          createdAt: m.createdAt,
          updatedAt: m.updatedAt
        }))
      );
    } catch (error) {
      console.error('Error getting mails:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // POST /api/mails - Create new mail
  static async createMail(req, res) {
    try {
      const { toUserId, subject, body, labels } = req.body;
      const fromUserId = req.headers['user-id'];

      if (!fromUserId) {
        return res.status(401).json({ error: 'User ID required in headers' });
      }

      // Validate required fields
      if (!toUserId || !subject || !body) {
        return res.status(400).json({ 
          error: 'Missing required fields: toUserId, subject, body' 
        });
      }

      // Check if recipient exists
      const recipient = await User.findById(toUserId).lean();
      if (!recipient) {
        return res.status(404).json({ error: 'Recipient not found' });
      }

      // Create mail instance to check for links
      const mail = new Mail({ fromUserId, toUserId, subject, body, labels: labels || [] });

      // Check for blacklisted URLs if mail contains links
      if (mail.containsLinks()) {
        const links = mail.extractLinks();
        const blacklistResults = await blacklistService.checkMultipleUrls(links);
        
        const hasBlacklistedUrl = blacklistResults.some(result => result.isBlacklisted);
        if (hasBlacklistedUrl) {
          return res.status(400).json({ 
            error: 'Mail contains blacklisted URLs and cannot be sent' 
          });
        }
      }

      // Create and save the mail
      const createdMail = await mail.save();
      res.status(201).json(createdMail.toSafeJSON());
    } catch (error) {
      console.error('Error creating mail:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // GET /api/mails/:id - Get specific mail
  static async getMailById(req, res) {
    try {
      const { id } = req.params;
      const userId = req.headers['user-id'];

      if (!userId) {
        return res.status(401).json({ error: 'User ID required in headers' });
      }

      const mail = await Mail.findById(id);
      if (!mail) {
        return res.status(404).json({ error: 'Mail not found' });
      }

      // Check if user has access to this mail
      if (mail.fromUserId !== userId && mail.toUserId !== userId) {
        return res.status(403).json({ error: 'Access denied' });
      }

      res.status(200).json(mail.toSafeJSON());
    } catch (error) {
      console.error('Error getting mail:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // PATCH /api/mails/:id - Update mail
  static async updateMail(req, res) {
    try {
      const { id } = req.params;
      const userId = req.headers['user-id'];
      const updateData = req.body;

      if (!userId) {
        return res.status(401).json({ error: 'User ID required in headers' });
      }

      const mail = await Mail.findById(id);
      if (!mail) {
        return res.status(404).json({ error: 'Mail not found' });
      }

      // Check if user has access to this mail
      if (mail.fromUserId !== userId && mail.toUserId !== userId) {
        return res.status(403).json({ error: 'Access denied' });
      }

      Object.assign(mail, updateData);
      const updatedMail = await mail.save();
      res.status(200).json(updatedMail.toSafeJSON());
    } catch (error) {
      console.error('Error updating mail:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // DELETE /api/mails/:id - Delete mail
  static async deleteMail(req, res) {
    try {
      const { id } = req.params;
      const userId = req.headers['user-id'];

      if (!userId) {
        return res.status(401).json({ error: 'User ID required in headers' });
      }

      const mail = await Mail.findById(id);
      if (!mail) {
        return res.status(404).json({ error: 'Mail not found' });
      }

      // Check if user has access to this mail
      if (mail.fromUserId !== userId && mail.toUserId !== userId) {
        return res.status(403).json({ error: 'Access denied' });
      }

      mail.isDeleted = true;
      await mail.save();
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting mail:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // GET /api/mails/search/:query - Search mails
  static async searchMails(req, res) {
    try {
      const { query } = req.params;
      const userId = req.headers['user-id'];

      if (!userId) {
        return res.status(401).json({ error: 'User ID required in headers' });
      }

      if (!query || query.trim() === '') {
        return res.status(400).json({ error: 'Search query is required' });
      }

      const regex = new RegExp(query, 'i');
      const results = await Mail.find({
        $and: [
          { isDeleted: false },
          { $or: [{ fromUserId: userId }, { toUserId: userId }] },
          { $or: [{ subject: regex }, { body: regex }] }
        ]
      })
        .sort({ createdAt: -1 })
        .lean();
      res.status(200).json(
        results.map((m) => ({
          id: m._id.toString(),
          fromUserId: m.fromUserId.toString(),
          toUserId: m.toUserId.toString(),
          subject: m.subject,
          body: m.body,
          labels: m.labels,
          isRead: m.isRead,
          isStarred: m.isStarred,
          isDeleted: m.isDeleted,
          createdAt: m.createdAt,
          updatedAt: m.updatedAt
        }))
      );
    } catch (error) {
      console.error('Error searching mails:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

module.exports = MailController;