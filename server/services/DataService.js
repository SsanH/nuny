// In-memory data storage service
class DataService {
  constructor() {
    this.users = new Map();
    this.mails = new Map();
    this.labels = new Map();
    this.blacklist = new Map();
  }

  // User operations
  createUser(user) {
    this.users.set(user.id, user);
    return user;
  }

  getUserById(id) {
    return this.users.get(id);
  }

  getUserByUsername(username) {
    for (let user of this.users.values()) {
      if (user.username === username) {
        return user;
      }
    }
    return null;
  }

  getAllUsers() {
    return Array.from(this.users.values());
  }

  updateUser(id, userData) {
    const user = this.users.get(id);
    if (user) {
      user.update(userData);
      return user;
    }
    return null;
  }

  deleteUser(id) {
    return this.users.delete(id);
  }

  // Mail operations
  createMail(mail) {
    this.mails.set(mail.id, mail);
    return mail;
  }

  getMailById(id) {
    return this.mails.get(id);
  }

  getMailsForUser(userId, limit = 50) {
    const userMails = Array.from(this.mails.values())
      .filter(mail => 
        (mail.fromUserId === userId || mail.toUserId === userId) && 
        !mail.isDeleted
      )
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, limit);
    
    return userMails;
  }

  updateMail(id, mailData) {
    const mail = this.mails.get(id);
    if (mail) {
      mail.update(mailData);
      return mail;
    }
    return null;
  }

  deleteMail(id) {
    const mail = this.mails.get(id);
    if (mail) {
      mail.update({ isDeleted: true });
      return true;
    }
    return false;
  }

  searchMails(userId, query) {
    const userMails = Array.from(this.mails.values())
      .filter(mail => 
        (mail.fromUserId === userId || mail.toUserId === userId) && 
        !mail.isDeleted &&
        (mail.subject.toLowerCase().includes(query.toLowerCase()) ||
         mail.body.toLowerCase().includes(query.toLowerCase()))
      )
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    return userMails;
  }

  // Label operations
  createLabel(label) {
    this.labels.set(label.id, label);
    return label;
  }

  getLabelById(id) {
    return this.labels.get(id);
  }

  getLabelsForUser(userId) {
    return Array.from(this.labels.values())
      .filter(label => label.userId === userId);
  }

  updateLabel(id, labelData) {
    const label = this.labels.get(id);
    if (label) {
      label.update(labelData);
      return label;
    }
    return null;
  }

  deleteLabel(id) {
    return this.labels.delete(id);
  }

  // Blacklist operations
  addToBlacklist(url) {
    const id = Date.now().toString();
    this.blacklist.set(id, { id, url, createdAt: new Date() });
    return { id, url };
  }

  removeFromBlacklist(id) {
    return this.blacklist.delete(id);
  }

  getBlacklist() {
    return Array.from(this.blacklist.values());
  }

  isUrlBlacklisted(url) {
    for (let item of this.blacklist.values()) {
      if (item.url === url) {
        return true;
      }
    }
    return false;
  }
}

// Singleton instance
const dataService = new DataService();
module.exports = dataService;