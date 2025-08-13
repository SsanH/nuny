const Label = require('../models/Label');

class LabelController {
  // GET /api/labels - Get all labels for user
  static async getLabels(req, res) {
    try {
      const userId = req.headers['user-id'];

      if (!userId) {
        return res.status(401).json({ error: 'User ID required in headers' });
      }

      const labels = await Label.find({ userId }).lean();
      res.status(200).json(
        labels.map((l) => ({
          id: l._id.toString(),
          name: l.name,
          color: l.color,
          userId: l.userId.toString(),
          createdAt: l.createdAt,
          updatedAt: l.updatedAt
        }))
      );
    } catch (error) {
      console.error('Error getting labels:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // POST /api/labels - Create new label
  static async createLabel(req, res) {
    try {
      const { name, color } = req.body;
      const userId = req.headers['user-id'];

      if (!userId) {
        return res.status(401).json({ error: 'User ID required in headers' });
      }

      // Validate required fields
      if (!name) {
        return res.status(400).json({ 
          error: 'Missing required field: name' 
        });
      }

      // Check if label with same name already exists for this user
      const duplicateLabel = await Label.findOne({ userId, name }).lean();
      
      if (duplicateLabel) {
        return res.status(409).json({ 
          error: 'Label with this name already exists' 
        });
      }

      // Create new label
      const createdLabel = await Label.create({ name, color, userId });
      res.status(201).json({
        id: createdLabel._id.toString(),
        name: createdLabel.name,
        color: createdLabel.color,
        userId: createdLabel.userId.toString(),
        createdAt: createdLabel.createdAt,
        updatedAt: createdLabel.updatedAt
      });
    } catch (error) {
      console.error('Error creating label:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // GET /api/labels/:id - Get specific label
  static async getLabelById(req, res) {
    try {
      const { id } = req.params;
      const userId = req.headers['user-id'];

      if (!userId) {
        return res.status(401).json({ error: 'User ID required in headers' });
      }

      const label = await Label.findById(id);
      if (!label) {
        return res.status(404).json({ error: 'Label not found' });
      }

      // Check if user owns this label
      if (label.userId !== userId) {
        return res.status(403).json({ error: 'Access denied' });
      }

      res.status(200).json({
        id: label._id.toString(),
        name: label.name,
        color: label.color,
        userId: label.userId.toString(),
        createdAt: label.createdAt,
        updatedAt: label.updatedAt
      });
    } catch (error) {
      console.error('Error getting label:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // PATCH /api/labels/:id - Update label
  static async updateLabel(req, res) {
    try {
      const { id } = req.params;
      const userId = req.headers['user-id'];
      const updateData = req.body;

      if (!userId) {
        return res.status(401).json({ error: 'User ID required in headers' });
      }

      const label = await Label.findById(id);
      if (!label) {
        return res.status(404).json({ error: 'Label not found' });
      }

      // Check if user owns this label
      if (label.userId !== userId) {
        return res.status(403).json({ error: 'Access denied' });
      }

      // If updating name, check for duplicates
      if (updateData.name && updateData.name !== label.name) {
        const duplicateLabel = await Label.findOne({ userId, name: updateData.name, _id: { $ne: id } }).lean();
        
        if (duplicateLabel) {
          return res.status(409).json({ 
            error: 'Label with this name already exists' 
          });
        }
      }

      Object.assign(label, updateData);
      const updatedLabel = await label.save();
      res.status(200).json({
        id: updatedLabel._id.toString(),
        name: updatedLabel.name,
        color: updatedLabel.color,
        userId: updatedLabel.userId.toString(),
        createdAt: updatedLabel.createdAt,
        updatedAt: updatedLabel.updatedAt
      });
    } catch (error) {
      console.error('Error updating label:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // DELETE /api/labels/:id - Delete label
  static async deleteLabel(req, res) {
    try {
      const { id } = req.params;
      const userId = req.headers['user-id'];

      if (!userId) {
        return res.status(401).json({ error: 'User ID required in headers' });
      }

      const label = await Label.findById(id);
      if (!label) {
        return res.status(404).json({ error: 'Label not found' });
      }

      // Check if user owns this label
      if (label.userId !== userId) {
        return res.status(403).json({ error: 'Access denied' });
      }

      await Label.findByIdAndDelete(id);
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting label:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

module.exports = LabelController;