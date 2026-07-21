import React from 'react'

const Sidebar = () => {
  const menuItems = [
    { icon: "bi-house-door-fill", label: "Home" },
    { icon: "bi-compass", label: "Explore" },
    { icon: "bi-play-btn", label: "Subscriptions" },
    { icon: "bi-film", label: "Originals" },
    { icon: "bi-music-note-beamed", label: "Music" },
    { icon: "bi-trophy", label: "Sports" }
  ]

  return (
    <aside className="sidebar">
      <ul className="sidebar-menu">
        {menuItems.map((item, idx) => (
          <li key={idx}>
            <i className={`bi ${item.icon}`}></i>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
      <hr />
      <div className="sidebar-footer-links">
        <a href="#">About</a>
        <a href="#">Press</a>
        <a href="#">Copyright</a>
        <a href="#">Contact us</a>
      </div>
    </aside>
  )
}

export default Sidebar