import React from 'react';
import { Search, Bell, Menu, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const Navbar = ({ toggleSidebar }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="navbar">
      <div className="navbar-left">
        <button className="menu-btn" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
        <div className="search-container">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="search-input"
          />
        </div>
      </div>
      
      <div className="navbar-right">
        <button className="theme-toggle" onClick={toggleTheme}>
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <div className="notification-container">
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </div>
        <div className="user-avatar">
          <img 
            src="https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop" 
            alt="User Avatar" 
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;