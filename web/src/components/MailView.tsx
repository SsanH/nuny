import React from 'react';
import { Mail, User } from './Dashboard';

interface MailViewProps {
  mail: Mail | null;
  onClose: () => void;
  onDelete: (mailId: string) => void;
  onToggleStarred: (mailId: string, isStarred: boolean) => void;
  getUserById: (userId: string) => User | undefined;
}

const MailView: React.FC<MailViewProps> = ({
  mail,
  onClose,
  onDelete,
  onToggleStarred,
  getUserById
}) => {
  if (!mail) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center h-100 text-muted">
        <i className="bi bi-envelope-open display-1 mb-3"></i>
        <h5>No email selected</h5>
        <p>Select an email from the list to view it here</p>
      </div>
    );
  }

  const sender = getUserById(mail.fromUserId);
  const recipient = getUserById(mail.toUserId);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleDelete = () => {
    onDelete(mail.id);
  };

  const handleToggleStarred = () => {
    onToggleStarred(mail.id, !mail.isStarred);
  };

  return (
    <div className="h-100 d-flex flex-column">
      {/* Mail Header */}
      <div className="border-bottom p-4 bg-white">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <button
            className="btn btn-outline-secondary"
            onClick={onClose}
            title="Back to inbox"
          >
            <i className="bi bi-arrow-left me-2"></i>
            Back
          </button>
          
          <div className="d-flex align-items-center">
            <button
              className="btn btn-outline-secondary me-2"
              onClick={handleToggleStarred}
              title={mail.isStarred ? 'Unstar' : 'Star'}
            >
              <i className={`bi bi-star${mail.isStarred ? '-fill text-warning' : ''}`}></i>
            </button>
            <button
              className="btn btn-outline-danger"
              onClick={handleDelete}
              title="Delete"
            >
              <i className="bi bi-trash"></i>
            </button>
          </div>
        </div>

        <h2 className="h4 mb-3">{mail.subject || '(no subject)'}</h2>

        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            {sender?.profilePicture ? (
              <img
                src={sender.profilePicture}
                alt={sender.name}
                className="profile-avatar me-3"
              />
            ) : (
              <div className="profile-avatar bg-primary text-white d-flex align-items-center justify-content-center me-3">
                {sender?.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            )}
            
            <div>
              <div className="fw-bold">
                {sender?.name || sender?.username || 'Unknown Sender'}
              </div>
              <div className="text-muted small">
                to {recipient?.name || recipient?.username || 'Unknown Recipient'}
              </div>
            </div>
          </div>
          
          <div className="text-muted small">
            {formatDate(mail.createdAt)}
          </div>
        </div>

        {/* Labels */}
        {mail.labels.length > 0 && (
          <div className="mt-3">
            {mail.labels.map((labelName, index) => (
              <span
                key={index}
                className="badge bg-secondary me-2 mb-1"
              >
                {labelName}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Mail Content */}
      <div className="flex-grow-1 p-4 bg-white overflow-auto">
        <div 
          className="mail-content"
          style={{ 
            whiteSpace: 'pre-wrap', 
            wordWrap: 'break-word',
            lineHeight: '1.6',
            fontSize: '14px'
          }}
        >
          {mail.body}
        </div>
      </div>

      {/* Reply Actions */}
      <div className="border-top p-3 bg-light">
        <div className="d-flex gap-2">
          <button className="btn btn-primary">
            <i className="bi bi-reply me-2"></i>
            Reply
          </button>
          <button className="btn btn-outline-primary">
            <i className="bi bi-reply-all me-2"></i>
            Reply All
          </button>
          <button className="btn btn-outline-primary">
            <i className="bi bi-arrow-right me-2"></i>
            Forward
          </button>
        </div>
      </div>
    </div>
  );
};

export default MailView;