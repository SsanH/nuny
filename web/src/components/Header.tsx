import React, { useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

interface HeaderProps {
  onSearch: (query: string) => void;
  onCompose: () => void;
  searchQuery: string;
}

const Header: React.FC<HeaderProps> = ({ onSearch, onCompose, searchQuery }) => {
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localSearchQuery);
  };

  const handleSearchClear = () => {
    setLocalSearchQuery('');
    onSearch('');
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light gmail-header">
      <div className="container-fluid">
        {/* Logo and Menu */}
        <div className="d-flex align-items-center">
          <button
            className="btn btn-link text-decoration-none me-3"
            type="button"
          >
            <i className="bi bi-list fs-4"></i>
          </button>
          
          <a className="navbar-brand d-flex align-items-center" href="/">
            <i className="bi bi-envelope-fill text-primary me-2 fs-4"></i>
            <span className="fw-bold">Gmail</span>
          </a>
        </div>

        {/* Search Bar */}
        <div className="flex-grow-1 mx-4">
          <form onSubmit={handleSearchSubmit} className="position-relative">
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0">
                <i className="bi bi-search text-muted"></i>
              </span>
              <input
                ref={searchInputRef}
                type="text"
                className="form-control border-start-0 search-box"
                placeholder="Search mail"
                value={localSearchQuery}
                onChange={(e) => setLocalSearchQuery(e.target.value)}
              />
              {localSearchQuery && (
                <button
                  type="button"
                  className="btn btn-link position-absolute end-0 top-50 translate-middle-y me-2"
                  onClick={handleSearchClear}
                  style={{ zIndex: 10 }}
                >
                  <i className="bi bi-x-lg text-muted"></i>
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right Side Actions */}
        <div className="d-flex align-items-center">
          {/* Compose Button */}
          <button
            className="btn btn-primary compose-button me-3"
            onClick={onCompose}
          >
            <i className="bi bi-pencil-square me-2"></i>
            Compose
          </button>

          {/* Theme Toggle */}
          <button
            className="btn btn-outline-secondary me-3"
            onClick={toggleTheme}
            title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
          >
            <i className={`bi bi-${isDarkMode ? 'sun' : 'moon'}-fill`}></i>
          </button>

          {/* Apps Menu */}
          <div className="dropdown me-3">
            <button
              className="btn btn-link text-decoration-none"
              type="button"
              data-bs-toggle="dropdown"
            >
              <i className="bi bi-grid-3x3-gap-fill fs-5"></i>
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li><span className="dropdown-item-text">Google Apps</span></li>
              <li><hr className="dropdown-divider" /></li>
              <li><a className="dropdown-item" href="#"><i className="bi bi-envelope me-2"></i>Gmail</a></li>
              <li><a className="dropdown-item" href="#"><i className="bi bi-calendar me-2"></i>Calendar</a></li>
              <li><a className="dropdown-item" href="#"><i className="bi bi-cloud me-2"></i>Drive</a></li>
            </ul>
          </div>

          {/* User Menu */}
          <div className="dropdown">
            <button
              className="btn btn-link text-decoration-none d-flex align-items-center"
              type="button"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              {user?.profilePicture ? (
                <img
                  src={user.profilePicture}
                  alt={user.name}
                  className="profile-avatar"
                />
              ) : (
                <div className="profile-avatar bg-primary text-white d-flex align-items-center justify-content-center">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
              )}
            </button>
            
            {showUserMenu && (
              <div className="dropdown-menu dropdown-menu-end show">
                <div className="dropdown-header">
                  <div className="d-flex align-items-center">
                    {user?.profilePicture ? (
                      <img
                        src={user.profilePicture}
                        alt={user.name}
                        className="profile-avatar me-3"
                      />
                    ) : (
                      <div className="profile-avatar bg-primary text-white d-flex align-items-center justify-content-center me-3">
                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                      </div>
                    )}
                    <div>
                      <div className="fw-bold">{user?.name}</div>
                      <div className="text-muted small">{user?.email}</div>
                    </div>
                  </div>
                </div>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <a className="dropdown-item" href="#">
                    <i className="bi bi-person me-2"></i>
                    Manage your account
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    <i className="bi bi-gear me-2"></i>
                    Settings
                  </a>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <button className="dropdown-item" onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Sign out
                  </button>
                </li>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;