const User = require('../models/User');

class UserController {
  // POST /api/users - Register new user
  static async createUser(req, res) {
    try {
      const { username, password, email, name, profilePicture } = req.body;

      // Validate required fields
      if (!username || !password || !email || !name) {
        return res.status(400).json({ 
          error: 'Missing required fields: username, password, email, name' 
        });
      }

      // Check if username already exists
      const existingUser = await User.findOne({ username }).lean();
      if (existingUser) {
        return res.status(409).json({ 
          error: 'Username already exists' 
        });
      }

      // Create new user
      const createdUser = await User.create({ username, password, email, name, profilePicture });

      res.status(201).json(createdUser.toSafeJSON());
    } catch (error) {
      console.error('Error creating user:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // GET /api/users/:id - Get user by ID
  static async getUserById(req, res) {
    try {
      const { id } = req.params;
      const user = await User.findById(id);

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.status(200).json(user.toSafeJSON());
    } catch (error) {
      console.error('Error getting user:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // POST /api/tokens - Login (authenticate user)
  static async authenticateUser(req, res) {
    try {
      const { username, password } = req.body;

      // Validate required fields
      if (!username || !password) {
        return res.status(400).json({ 
          error: 'Missing required fields: username, password' 
        });
      }

      // Find user by username
      const user = await User.findOne({ username });
      if (!user || user.password !== password) {
        return res.status(401).json({ 
          error: 'Invalid username or password' 
        });
      }

      // Return user ID (in next exercise, this will be replaced with proper token)
      res.status(200).json({ 
        userId: user._id.toString(),
        message: 'Authentication successful' 
      });
    } catch (error) {
      console.error('Error authenticating user:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // PATCH /api/users/:id - Update user
  static async updateUser(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const updatedUser = await User.findByIdAndUpdate(id, updateData, { new: true });
      if (!updatedUser) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.status(200).json(updatedUser.toSafeJSON());
    } catch (error) {
      console.error('Error updating user:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // DELETE /api/users/:id - Delete user
  static async deleteUser(req, res) {
    try {
      const { id } = req.params;
      const result = await User.findByIdAndDelete(id);

      if (!result) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.status(204).send();
    } catch (error) {
      console.error('Error deleting user:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

module.exports = UserController;