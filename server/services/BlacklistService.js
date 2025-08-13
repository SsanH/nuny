const axios = require('axios');

class BlacklistService {
  constructor(exerciseTwoServerUrl = 'http://localhost:8080') {
    this.serverUrl = exerciseTwoServerUrl;
  }

  // Check if URL is blacklisted by connecting to Exercise 2 server
  async checkUrl(url) {
    try {
      const response = await axios.post(`${this.serverUrl}/check`, { url });
      return response.data.isBlacklisted || false;
    } catch (error) {
      console.error('Error checking URL with Exercise 2 server:', error.message);
      // If we can't reach the server, assume URL is safe
      return false;
    }
  }

  // Add URL to blacklist via Exercise 2 server
  async addToBlacklist(url) {
    try {
      const response = await axios.post(`${this.serverUrl}/blacklist`, { url });
      return response.data;
    } catch (error) {
      console.error('Error adding URL to blacklist:', error.message);
      throw new Error('Failed to add URL to blacklist');
    }
  }

  // Remove URL from blacklist via Exercise 2 server
  async removeFromBlacklist(id) {
    try {
      const response = await axios.delete(`${this.serverUrl}/blacklist/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error removing URL from blacklist:', error.message);
      throw new Error('Failed to remove URL from blacklist');
    }
  }

  // Check multiple URLs
  async checkMultipleUrls(urls) {
    const results = await Promise.all(
      urls.map(async (url) => {
        const isBlacklisted = await this.checkUrl(url);
        return { url, isBlacklisted };
      })
    );
    return results;
  }
}

module.exports = new BlacklistService();