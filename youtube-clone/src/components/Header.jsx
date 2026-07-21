import React from 'react'

const Header = () => {
  return (
    <header className="header">
      <div className="logo-area">
        <i className="bi bi-list menu-icon"></i>
        <i className="bi bi-youtube youtube-icon"></i>
        <span className="logo-text">YouTube</span>
        <span className="country-code">ZA</span>
      </div>
      <div className="search-area">
        <input type="text" placeholder="Search" className="search-input" />
        <button className="search-btn">
          <i className="bi bi-search"></i>
        </button>
        <button className="mic-btn">
          <i className="bi bi-mic"></i>
        </button>
      </div>
      <div className="user-area">
        <i className="bi bi-camera-reels"></i>
        <i className="bi bi-bell"></i>
        <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="avatar" className="avatar" />
      </div>
    </header>
  )
}

export default Header