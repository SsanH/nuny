import React from 'react';
import { Label } from './Dashboard';

interface SidebarProps {
  labels: Label[];
  activeView: 'inbox' | 'sent' | 'starred' | 'search';
  onViewChange: (view: 'inbox' | 'sent' | 'starred' | 'search') => void;
  onCompose: () => void;
  unreadCount: number;
}

const Sidebar: React.FC<SidebarProps> = ({
  labels,
  activeView,
  onViewChange,
  onCompose,
  unreadCount
}) => {
  const sidebarItems = [
    {
      id: 'inbox',
      label: 'Inbox',
      icon: 'bi-inbox',
      count: unreadCount,
      view: 'inbox' as const
    },
    {
      id: 'starred',
      label: 'Starred',
      icon: 'bi-star',
      view: 'starred' as const
    },
    {
      id: 'sent',
      label: 'Sent',
      icon: 'bi-send',
      view: 'sent' as const
    },
    {
      id: 'drafts',
      label: 'Drafts',
      icon: 'bi-file-earmark-text'
    },
    {
      id: 'important',
      label: 'Important',
      icon: 'bi-bookmark'
    },
    {
      id: 'spam',
      label: 'Spam',
      icon: 'bi-exclamation-triangle'
    },
    {
      id: 'trash',
      label: 'Trash',
      icon: 'bi-trash'
    }
  ];

  return (
    <div className="gmail-sidebar" style={{ width: '280px' }}>
      <div className="p-3">
        {/* Compose Button */}
        <button
          className="btn btn-primary compose-button w-100 mb-4"
          onClick={onCompose}
        >
          <i className="bi bi-pencil-square me-2"></i>
          Compose
        </button>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <ul className="nav flex-column">
            {sidebarItems.map((item) => (
              <li key={item.id} className="nav-item mb-1">
                <button
                  className={`nav-link d-flex align-items-center justify-content-between w-100 text-start border-0 bg-transparent ${
                    item.view && activeView === item.view ? 'active' : ''
                  }`}
                  onClick={() => item.view && onViewChange(item.view)}
                  disabled={!item.view}
                >
                  <div className="d-flex align-items-center">
                    <i className={`bi ${item.icon} me-3`}></i>
                    <span>{item.label}</span>
                  </div>
                  {item.count && item.count > 0 && (
                    <span className="badge bg-primary rounded-pill">
                      {item.count}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Labels Section */}
        {labels.length > 0 && (
          <div className="mt-4">
            <h6 className="text-muted small fw-bold mb-3 px-3">LABELS</h6>
            <nav className="sidebar-nav">
              <ul className="nav flex-column">
                {labels.map((label) => (
                  <li key={label.id} className="nav-item mb-1">
                    <button
                      className="nav-link d-flex align-items-center w-100 text-start border-0 bg-transparent"
                      onClick={() => {
                        // Handle label filtering
                      }}
                    >
                      <div
                        className="rounded-circle me-3"
                        style={{
                          width: '12px',
                          height: '12px',
                          backgroundColor: label.color
                        }}
                      ></div>
                      <span className="text-truncate">{label.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}

        {/* Storage Info */}
        <div className="mt-5 px-3">
          <div className="small text-muted mb-2">
            <i className="bi bi-cloud me-2"></i>
            Storage
          </div>
          <div className="progress mb-2" style={{ height: '4px' }}>
            <div
              className="progress-bar bg-primary"
              role="progressbar"
              style={{ width: '15%' }}
            ></div>
          </div>
          <div className="small text-muted">
            1.2 GB of 15 GB used
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-4 px-3">
          <div className="d-flex flex-wrap small text-muted">
            <a href="#" className="text-decoration-none me-3 mb-2">Terms</a>
            <a href="#" className="text-decoration-none me-3 mb-2">Privacy</a>
            <a href="#" className="text-decoration-none me-3 mb-2">Program Policies</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;