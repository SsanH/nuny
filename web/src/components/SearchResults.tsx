import React from 'react';
import { Mail, User } from './Dashboard';

interface SearchResultsProps {
  mails: Mail[];
  query: string;
  onMailSelect: (mail: Mail) => void;
  onToggleStarred: (mailId: string, isStarred: boolean) => void;
  onMarkAsRead: (mailId: string, isRead: boolean) => void;
  onDeleteMail: (mailId: string) => void;
  getUserById: (userId: string) => User | undefined;
}

const SearchResults: React.FC<SearchResultsProps> = ({
  mails,
  query,
  onMailSelect,
  onToggleStarred,
  onMarkAsRead,
  onDeleteMail,
  getUserById
}) => {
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

  const highlightSearchTerm = (text: string, searchTerm: string) => {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-warning">{part}</mark>
      ) : (
        part
      )
    );
  };

  const truncateText = (text: string, maxLength: number = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  if (mails.length === 0) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center h-100 text-muted">
        <i className="bi bi-search display-1 mb-3"></i>
        <h5>No results found</h5>
        <p className="text-center">
          No emails found for "<strong>{query}</strong>"
        </p>
        <p className="text-center small">
          Try different keywords or check your spelling
        </p>
      </div>
    );
  }

  return (
    <div className="h-100 d-flex flex-column">
      {/* Search Header */}
      <div className="border-bottom p-3 bg-white">
        <div className="d-flex align-items-center justify-content-between">
          <h5 className="mb-0">
            <i className="bi bi-search me-2"></i>
            Search results for "{query}"
          </h5>
          <span className="text-muted small">
            {mails.length} {mails.length === 1 ? 'result' : 'results'}
          </span>
        </div>
      </div>

      {/* Results List */}
      <div className="flex-grow-1 overflow-auto mail-list">
        {mails.map((mail) => {
          const sender = getUserById(mail.fromUserId);
          const recipient = getUserById(mail.toUserId);
          
          return (
            <div
              key={mail.id}
              className={`mail-preview d-flex align-items-center ${
                !mail.isRead ? 'mail-unread' : ''
              }`}
            >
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
                    {sender?.name || sender?.username || 'Unknown'}
                  </span>
                  {recipient && sender?.id !== recipient.id && (
                    <div className="small text-muted">
                      to {recipient.name || recipient.username}
                    </div>
                  )}
                </div>

                <div className="flex-grow-1 me-3">
                  <div className={`mail-subject ${!mail.isRead ? 'fw-bold' : ''}`}>
                    {highlightSearchTerm(mail.subject || '(no subject)', query)}
                  </div>
                  <div className="mail-snippet">
                    {highlightSearchTerm(truncateText(mail.body), query)}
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

export default SearchResults;