import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Inbox from './Inbox';
import ComposeModal from './ComposeModal';
import MailView from './MailView';
import SearchResults from './SearchResults';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

export interface Mail {
  id: string;
  fromUserId: string;
  toUserId: string;
  subject: string;
  body: string;
  labels: string[];
  isRead: boolean;
  isStarred: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Label {
  id: string;
  name: string;
  color: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  profilePicture?: string;
}

const Dashboard: React.FC = () => {
  const [mails, setMails] = useState<Mail[]>([]);
  const [labels, setLabels] = useState<Label[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCompose, setShowCompose] = useState(false);
  const [selectedMail, setSelectedMail] = useState<Mail | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Mail[]>([]);
  const [activeView, setActiveView] = useState<'inbox' | 'sent' | 'starred' | 'search'>('inbox');
  const { user } = useAuth();

  const API_BASE_URL = process.env.NODE_ENV === 'production' 
    ? '/api' 
    : 'http://localhost:3000/api';

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      await Promise.all([
        loadMails(),
        loadLabels(),
        loadUsers()
      ]);
    } catch (error) {
      console.error('Error loading initial data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMails = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/mails`);
      setMails(response.data);
    } catch (error) {
      console.error('Error loading mails:', error);
    }
  };

  const loadLabels = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/labels`);
      setLabels(response.data);
    } catch (error) {
      console.error('Error loading labels:', error);
    }
  };

  const loadUsers = async () => {
    try {
      // In a real app, you'd have an endpoint to get all users or search users
      // For now, we'll just store the current user
      if (user) {
        setUsers([user]);
      }
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const handleSendMail = async (mailData: {
    toUserId: string;
    subject: string;
    body: string;
    labels: string[];
  }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/mails`, mailData);
      const newMail = response.data;
      setMails(prev => [newMail, ...prev]);
      setShowCompose(false);
      return true;
    } catch (error) {
      console.error('Error sending mail:', error);
      return false;
    }
  };

  const handleDeleteMail = async (mailId: string) => {
    try {
      await axios.delete(`${API_BASE_URL}/mails/${mailId}`);
      setMails(prev => prev.filter(mail => mail.id !== mailId));
      setSelectedMail(null);
    } catch (error) {
      console.error('Error deleting mail:', error);
    }
  };

  const handleToggleStarred = async (mailId: string, isStarred: boolean) => {
    try {
      await axios.patch(`${API_BASE_URL}/mails/${mailId}`, { isStarred });
      setMails(prev => prev.map(mail => 
        mail.id === mailId ? { ...mail, isStarred } : mail
      ));
    } catch (error) {
      console.error('Error updating mail:', error);
    }
  };

  const handleMarkAsRead = async (mailId: string, isRead: boolean) => {
    try {
      await axios.patch(`${API_BASE_URL}/mails/${mailId}`, { isRead });
      setMails(prev => prev.map(mail => 
        mail.id === mailId ? { ...mail, isRead } : mail
      ));
    } catch (error) {
      console.error('Error updating mail:', error);
    }
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      setActiveView('inbox');
      setSearchQuery('');
      return;
    }

    try {
      const response = await axios.get(`${API_BASE_URL}/mails/search/${encodeURIComponent(query)}`);
      setSearchResults(response.data);
      setActiveView('search');
      setSearchQuery(query);
    } catch (error) {
      console.error('Error searching mails:', error);
      setSearchResults([]);
    }
  };

  const getFilteredMails = () => {
    if (!user) return [];

    switch (activeView) {
      case 'sent':
        return mails.filter(mail => mail.fromUserId === user.id);
      case 'starred':
        return mails.filter(mail => mail.isStarred && (mail.fromUserId === user.id || mail.toUserId === user.id));
      case 'search':
        return searchResults;
      case 'inbox':
      default:
        return mails.filter(mail => mail.toUserId === user.id || mail.fromUserId === user.id);
    }
  };

  const getUserById = (userId: string): User | undefined => {
    return users.find(u => u.id === userId) || user;
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column vh-100">
      <Header 
        onSearch={handleSearch}
        onCompose={() => setShowCompose(true)}
        searchQuery={searchQuery}
      />
      
      <div className="d-flex flex-grow-1">
        <Sidebar 
          labels={labels}
          activeView={activeView}
          onViewChange={setActiveView}
          onCompose={() => setShowCompose(true)}
          unreadCount={mails.filter(mail => !mail.isRead && mail.toUserId === user?.id).length}
        />
        
        <main className="flex-grow-1 gmail-main-content">
          <Routes>
            <Route 
              path="/" 
              element={
                <Inbox
                  mails={getFilteredMails()}
                  onMailSelect={setSelectedMail}
                  onToggleStarred={handleToggleStarred}
                  onMarkAsRead={handleMarkAsRead}
                  onDeleteMail={handleDeleteMail}
                  getUserById={getUserById}
                  activeView={activeView}
                  searchQuery={searchQuery}
                />
              } 
            />
            <Route 
              path="/mail/:id" 
              element={
                <MailView
                  mail={selectedMail}
                  onClose={() => setSelectedMail(null)}
                  onDelete={handleDeleteMail}
                  onToggleStarred={handleToggleStarred}
                  getUserById={getUserById}
                />
              } 
            />
          </Routes>
        </main>
      </div>

      {showCompose && (
        <ComposeModal
          show={showCompose}
          onHide={() => setShowCompose(false)}
          onSend={handleSendMail}
          labels={labels}
          users={users}
        />
      )}
    </div>
  );
};

export default Dashboard;