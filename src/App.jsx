import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import { VIDEO_DATA } from './data/videos';
import VideoCard from './components/VideoCard';
import Sidebar from './components/Sidebar';
import ChipBar from './components/ChipBar';

const App = () => {
  const [filteredVideos, setFilteredVideos] = useState(VIDEO_DATA);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChip, setActiveChip] = useState('All');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const searchInputRef = useRef(null);

  // Filter videos based on search query and active chip
  useEffect(() => {
    let result = [...VIDEO_DATA];

    // Apply chip filter
    if (activeChip !== 'All') {
      const keyword = activeChip.toLowerCase();
      result = result.filter(v =>
        v.title.toLowerCase().includes(keyword) ||
        v.channel.toLowerCase().includes(keyword)
      );
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(v =>
        v.title.toLowerCase().includes(query) ||
        v.channel.toLowerCase().includes(query)
      );
    }

    setFilteredVideos(result);
  }, [searchQuery, activeChip]);

  // Handle search
  const handleSearch = () => {
    const query = searchInputRef.current?.value || '';
    setSearchQuery(query);
    if (query.trim()) {
      setActiveChip('All');
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // Handle chip click
  const handleChipClick = (chip) => {
    setActiveChip(chip);
    if (chip === 'All') {
      setSearchQuery('');
      if (searchInputRef.current) {
        searchInputRef.current.value = '';
      }
    } else {
      setSearchQuery(chip.toLowerCase());
      if (searchInputRef.current) {
        searchInputRef.current.value = chip;
      }
    }
  };

  // Handle video click
  const handleVideoClick = (video) => {
    alert(`🔴 Now playing: "${video.title}"\nChannel: ${video.channel}\nViews: ${video.views}\nDuration: ${video.duration}`);
  };

  // Reset everything
  const handleReset = () => {
    setSearchQuery('');
    setActiveChip('All');
    setFilteredVideos(VIDEO_DATA);
    if (searchInputRef.current) {
      searchInputRef.current.value = '';
    }
    setSidebarOpen(false);
  };

  // Toggle sidebar (mobile)
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Close sidebar on large screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 800 && sidebarOpen) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [sidebarOpen]);

  // Close sidebar when clicking outside (mobile)
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (window.innerWidth < 800 && sidebarOpen) {
        const sidebar = document.querySelector('.sidebar');
        const menuBtn = document.querySelector('.menu-icon');
        if (sidebar && !sidebar.contains(e.target) && !menuBtn?.contains(e.target)) {
          setSidebarOpen(false);
        }
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [sidebarOpen]);

  return (
    <div className="app">
      {/* Header / Navbar */}
      <header className="navbar">
        <div className="nav-left">
          <div className="menu-icon" onClick={toggleSidebar}>
            <i className="fas fa-bars"></i>
          </div>
          <a href="#" className="logo" onClick={(e) => { e.preventDefault(); handleReset(); }}>
            <i className="fab fa-youtube"></i>
            <span>Tube</span><span className="clone-badge">clone</span>
          </a>
        </div>

        <div className="nav-center">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search"
              ref={searchInputRef}
              onKeyDown={handleSearchKeyDown}
              defaultValue=""
            />
            <button onClick={handleSearch}>
              <i className="fas fa-search"></i>
            </button>
          </div>
        </div>

        <div className="nav-right">
          <i className="fas fa-video nav-icon"></i>
          <i className="fas fa-bell nav-icon"></i>
          <div className="avatar">U</div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="app-container">
        <Sidebar isOpen={sidebarOpen} />

        <main className="main-content">
          <ChipBar activeChip={activeChip} onChipClick={handleChipClick} />

          <div className="video-grid">
            {filteredVideos.length > 0 ? (
              filteredVideos.map(video => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onVideoClick={handleVideoClick}
                />
              ))
            ) : (
              <div className="no-videos">
                <i className="fas fa-video-slash"></i>
                <p>No videos found. Try a different search.</p>
              </div>
            )}
          </div>

          <div className="footer-note">
            🎬 TubeClone · React YouTube clone for GitHub deployment ·
            <a href="#" onClick={(e) => { e.preventDefault(); handleReset(); }}> refresh videos</a>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
