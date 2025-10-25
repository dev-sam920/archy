import React from 'react';
import '../Css/Database.css';

const Database = () => {
  return (
    <div className="database-container">
      <header className="database-header">
        <div className="header-left">
          <h1>Database</h1>
          <p>Manage your database instances</p>
        </div>
        <button className="create-db-btn">+ Create Database</button>
      </header>

      <div className="database-content">
        <div className="search-section">
          <div className="search-input">
            <input type="text" placeholder="Search databases..." />
          </div>
          <button className="type-filter">
            All Types
            <span className="chevron-down">▼</span>
          </button>
        </div>

        <div className="empty-state">
          <div className="empty-icon">
            <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" fill="none">
              <path d="M12 2C6.47715 2 2 4.47715 2 7.5V16.5C2 19.5228 6.47715 22 12 22C17.5228 22 22 19.5228 22 16.5V7.5C22 4.47715 17.5228 2 12 2Z" strokeWidth="2"/>
              <path d="M2 7.5V12C2 15.0228 6.47715 17.5 12 17.5C17.5228 17.5 22 15.0228 22 12V7.5" strokeWidth="2"/>
            </svg>
          </div>
          <h2>No databases found</h2>
          <p>You haven't created any databases yet. Get started by<br />creating your first database.</p>
          <button className="create-db-btn">+ Create Database</button>
        </div>
      </div>
    </div>
  );
};

export default Database;