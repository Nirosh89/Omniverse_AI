// sidebar.js

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./sidebar.css";

function Sidebar({ selectedMode, setSelectedMode }) {
  const [active, setActive] = useState("In Chat");
  const [modesDropdownOpen, setModesDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear authentication tokens
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    
    // Navigate to login page
    navigate("/login");
  };

  const menuItems = [
    { id: "In Chat", icon: "💬", text: "In Chat", path: "/dashboard" },
    { id: "Saved Chats", icon: "💾", text: "Saved Chats", path: "/saved-chats" },
  ];

  const modes = [
    { id: "Explore", icon: "🔍", text: "Explore Omniverse", description: "Discover and explore new topics" },
    { id: "Documentation", icon: "📚", text: "Documentation", description: "Access help and guides" },
    { id: "Plans", icon: "📋", text: "Plans", description: "View your subscription plans" },
    { id: "Writer", icon: "✍️", text: "Writer", description: "Creative writing assistance" },
    { id: "Storyteller", icon: "📖", text: "Storyteller", description: "Craft engaging narratives" },
    { id: "Lyricist", icon: "🎵", text: "Lyricist", description: "Write song lyrics" },
    { id: "Detective", icon: "�", text: "Detective", description: "Solve mysteries and puzzles" },
    { id: "Game Master", icon: "🎮", text: "Game Master", description: "Create and run RPG adventures" },
    { id: "World Builder", icon: "🌍", text: "World Builder", description: "Design fictional worlds" },
  ];

  const otherMenuItems = [
    { id: "Settings", icon: "⚙️", text: "Settings", path: "/settings" },
    { id: "Profile", icon: "👤", text: "Profile", path: "/profile" },
  ];

  const handleModeSelect = (mode) => {
    setSelectedMode(mode);
    setActive(mode.id);
    setModesDropdownOpen(false);
  };

  return (
    <div className="sidebar">
      {/* Top Logo */}
      <div className="logo">
        <img src="/Chatbotlogo.png" alt="Omniverse Logo" className="logo-image" />
        <div className="logo-text">OMNIVERSE</div>
        <div className="logo-subtitle">CHAT WITHOUT LIMITS</div>
      </div>

      {/* Menu Items */}
      <div className="menu">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`menu-item ${active === item.id ? "active" : ""}`}
            onClick={() => {
              setActive(item.id);
              navigate(item.path);
            }}
          >
            <span className="icon">{item.icon}</span>
            <span className="text">{item.text}</span>
          </div>
        ))}

        {/* Modes Dropdown */}
        <div className="modes-dropdown">
          <div
            className={`menu-item dropdown-toggle ${modesDropdownOpen ? "open" : ""} ${active === "Modes" ? "active" : ""}`}
            onClick={() => setModesDropdownOpen(!modesDropdownOpen)}
          >
            <span className="icon">🎯</span>
            <span className="text">Modes</span>
            <span className="dropdown-arrow">{modesDropdownOpen ? "▼" : "▶"}</span>
          </div>
          
          {modesDropdownOpen && (
            <div className="dropdown-menu">
              {modes.map((mode) => (
                <div
                  key={mode.id}
                  className={`dropdown-item ${selectedMode?.id === mode.id ? "active" : ""}`}
                  onClick={() => handleModeSelect(mode)}
                >
                  <span className="dropdown-icon">{mode.icon}</span>
                  <div className="dropdown-content">
                    <span className="dropdown-text">{mode.text}</span>
                    <span className="dropdown-description">{mode.description}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {otherMenuItems.map((item) => (
          <div
            key={item.id}
            className={`menu-item ${active === item.id ? "active" : ""}`}
            onClick={() => {
              setActive(item.id);
              navigate(item.path);
            }}
          >
            <span className="icon">{item.icon}</span>
            <span className="text">{item.text}</span>
          </div>
        ))}
      </div>

      {/* Bottom Actions */}
      <div className="bottom-section">
        {/* Logout */}
        <div className="logout" onClick={handleLogout}>
          <span className="logout-icon">↩</span>
          <span className="logout-text">Logout</span>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;