import React from 'react';
import './Sidebar.css';

const Sidebar = ({ isOpen }) => {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-item active">
        <i className="fas fa-home"></i> Home
      </div>
      <div className="sidebar-item">
        <i className="fas fa-compass"></i> Explore
      </div>
      <div className="sidebar-item">
        <i className="fas fa-history"></i> History
      </div>
      <div className="sidebar-item">
        <i className="fas fa-clock"></i> Watch later
      </div>
      <div className="sidebar-item">
        <i className="fas fa-thumbs-up"></i> Liked videos
      </div>
      <div className="sidebar-divider"></div>
      <div className="sidebar-label">SUBSCRIPTIONS</div>
      <div className="sidebar-item">
        <i className="fas fa-circle" style={{ color: '#ff4d4d' }}></i> Music
      </div>
      <div className="sidebar-item">
        <i className="fas fa-circle" style={{ color: '#4d8aff' }}></i> Tech
      </div>
      <div className="sidebar-item">
        <i className="fas fa-circle" style={{ color: '#4daf6a' }}></i> Gaming
      </div>
      <div className="sidebar-divider"></div>
      <div className="sidebar-label">MORE</div>
      <div className="sidebar-item">
        <i className="fas fa-flag"></i> Report
      </div>
      <div className="sidebar-item">
        <i className="fas fa-cog"></i> Settings
      </div>
    </aside>
  );
};

export default Sidebar;
