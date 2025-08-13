import React, { useState } from 'react';
import { Mail, User } from './Dashboard';

interface InboxProps {
  mails: Mail[];
  onMailSelect: (mail: Mail) => void;
  onToggleStarred: (mailId: string, isStarred: boolean) => void;
  onMarkAsRead: (mailId: string, isRead: boolean) => void;
  onDeleteMail: (mailId: string) => void;
  getUserById: (userId: string) => User | undefined;
  activeView: 'inbox' | 'sent' | 'starred' | 'search';
  searchQuery?: string;
}

const Inbox: React.FC<InboxProps> = ({
  mails,
  onMailSelect,
  onToggleStarred,
  onMarkAsRead,
  onDeleteMail,
  getUserById,
  activeView,
  searchQuery
}) => {
  const [selectedMails, setSelectedMails] = useState<Set<string>>(new Set());
  const [selectAll, setSelectAll] = useState(false);

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedMails(new Set());
    } else {
      setSelectedMails(new Set(mails.map(mail => mail.id)));
    }
    setSelectAll(!selectAll);
  };

  const handleSelectMail = (mailId: string) => {
    const newSelected = new Set(selectedMails);
    if (newSelected.has(mailId)) {
      newSelected.delete(mailId);
    } else {
      newSelected.add(mailId);
    }
    setSelectedMails(newSelected);
    setSelectAll(newSelected.size === mails.length);
  };

  const handleBulkDelete = () => {
    selectedMails.forEach(mailId => onDeleteMail(mailId));
    setSelectedMails(new Set());
    setSelectAll(false);
  };

  const handleBulkMarkAsRead = (isRead: boolean) => {
    selectedMails.forEach(mailId => onMarkAsRead(mailId, isRead));
    setSelectedMails(new Set());
    setSelectAll(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffDays < 7) {
      return date.toLocaleDateString([], { weekday: 'short' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  const getViewTitle = () => {
    switch (activeView) {
      case 'sent':
        return 'Sent';
      case 'starred':
        return 'Starred';
      case 'search':
        return `Search results for "${searchQuery}"`;
      case 'inbox':
      default:
        return 'Inbox';
    }
  };

  const truncateText = (text: string, maxLength: number = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  if (mails.length === 0) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center h-100 text-muted">
        <i className="bi bi-inbox display-1 mb-3"></i>
        <h5>
          {activeView === 'search' ? 'No results found' : `Your ${getViewTitle().toLowerCase()} is empty`}
        </h5>
        <p className="text-center">
          {activeView === 'search' 
            ? `No emails found for "${searchQuery}"`
            : `No messages in your ${getViewTitle().toLowerCase()}`
          }
        </p>
      </div>
    );
  }

  return (
    <div className="h-100 d-flex flex-column">
      {/* Toolbar */}
      <div className="border-bottom p-3 bg-white">
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <div className="form-check me-3">
              <input
                className="form-check-input"
                type="checkbox"
                checked={selectAll}
                onChange={handleSelectAll}
              />
            </div>
            
            {selectedMails.size > 0 && (
              <div className="d-flex align-items-center">
                <button
                  className="btn btn-sm btn-outline-danger me-2"
                  onClick={handleBulkDelete}
                  title="Delete selected"
                >
                  <i className="bi bi-trash"></i>
                </button>
                <button
                  className="btn btn-sm btn-outline-secondary me-2"
                  onClick={() => handleBulkMarkAsRead(true)}
                  title="Mark as read"
                >
                  <i className="bi bi-envelope-open"></i>
                </button>
                <button
                  className="btn btn-sm btn-outline-secondary me-2"
                  onClick={() => handleBulkMarkAsRead(false)}
                  title="Mark as unread"
                >
                  <i className="bi bi-envelope"></i>
                </button>
                <span className="text-muted small">
                  {selectedMails.size} selected
                </span>
              </div>
            )}
          </div>

          <div className="d-flex align-items-center">
            <span className="text-muted small me-3">
              {mails.length} {mails.length === 1 ? 'message' : 'messages'}
            </span>
            <button className="btn btn-sm btn-outline-secondary">
              <i className="bi bi-arrow-clockwise"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mail List */}
      <div className="flex-grow-1 overflow-auto mail-list">
        {mails.map((mail) => {
          const sender = getUserById(mail.fromUserId);
          const recipient = getUserById(mail.toUserId);
          const isSelected = selectedMails.has(mail.id);
          
          return (
            <div
              key={mail.id}
              className={`mail-preview d-flex align-items-center ${
                !mail.isRead ? 'mail-unread' : ''
              } ${isSelected ? 'bg-light' : ''}`}
            >
              <div className="form-check me-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => handleSelectMail(mail.id)}
                />
              </div>

              <button
                className="btn btn-sm btn-link p-0 me-3 text-warning"
                onClick={() => onToggleStarred(mail.id, !mail.isStarred)}
                title={mail.isStarred ? 'Unstar' : 'Star'}
              >
                <i className={`bi bi-star${mail.isStarred ? '-fill' : ''}`}></i>
              </button>

              <div
                className="flex-grow-1 d-flex align-items-center cursor-pointer"
                onClick={() => {
                  onMailSelect(mail);
                  if (!mail.isRead) {
                    onMarkAsRead(mail.id, true);
                  }
                }}
              >
                <div className="me-3" style={{ minWidth: '200px' }}>
                  <span className={`${!mail.isRead ? 'fw-bold' : ''}`}>
                    {activeView === 'sent' 
                      ? `To: ${recipient?.name || recipient?.username || 'Unknown'}`
                      : `${sender?.name || sender?.username || 'Unknown'}`
                    }
                  </span>
                </div>

                <div className="flex-grow-1 me-3">
                  <div className={`mail-subject ${!mail.isRead ? 'fw-bold' : ''}`}>
                    {mail.subject || '(no subject)'}
                  </div>
                  <div className="mail-snippet">
                    {truncateText(mail.body)}
                  </div>
                </div>

                <div className="d-flex align-items-center">
                  {mail.labels.length > 0 && (
                    <div className="me-3">
                      {mail.labels.map((labelName, index) => (
                        <span
                          key={index}
                          className="label-badge bg-secondary text-white"
                        >
                          {labelName}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <div className="mail-time text-nowrap">
                    {formatDate(mail.createdAt)}
                  </div>
                </div>
              </div>

              <div className="ms-3">
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => onDeleteMail(mail.id)}
                  title="Delete"
                >
                  <i className="bi bi-trash"></i>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Inbox;