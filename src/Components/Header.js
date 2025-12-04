import React from 'react';
import '../App.css';

function Header() {
  return (
    <header className="app-header-bar">
      <div className="header-left">
        {/* Simple inline SVG logo */}
        <div className="app-logo" aria-hidden>
          <svg viewBox="0 0 64 64" width="36" height="36" xmlns="http://www.w3.org/2000/svg">
            <rect width="64" height="64" rx="12" fill="#1976d2" />
            <text x="50%" y="55%" textAnchor="middle" fontSize="28" fill="#fff" fontFamily="Arial, Helvetica, sans-serif">ST</text>
          </svg>
        </div>
        <span className="app-title">Self Tracking</span>
      </div>

      <div className="header-right">
        {/* User icon (circle with user glyph) */}
        <div className="user-icon" title="User">
          <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg" fill="#fff">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </div>
      </div>
    </header>
  );
}

export default Header;
