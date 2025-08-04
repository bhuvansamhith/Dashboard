import React from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import './sidebar.css';

import home from './images/home.png';
import audit from './images/audit.png';
import clients from './images/clients.png';
import articles from './images/articles.png';
import contact from './images/contacts.png';
import settings from './images/setting.png';
import logout from './images/logout.png';
import bell from './images/bell.png'
import search from './images/search.png'

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  return (
    <div className={`sidebar-container1 ${isOpen ? 'open' : ''}`}>
      <div className='titlecard'>
        <h1>Audit Ease.</h1>
        <button className="sidebar-close-btn" onClick={onClose}>✖</button>
      </div>

      

      <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""} onClick={onClose}>
        <img src={home} alt="" /> Dashboard
      </NavLink>
      <NavLink to="/audits" className={({ isActive }) => isActive ? "active-link" : ""} onClick={onClose}>
        <img src={audit} alt="" /> Audits
      </NavLink>
      <NavLink to="/clients" className={({ isActive }) => isActive ? "active-link" : ""} onClick={onClose}>
        <img src={clients} alt="" /> Clients
      </NavLink>
      <NavLink to="/articles" className={({ isActive }) => isActive ? "active-link" : ""} onClick={onClose}>
        <img src={articles} alt="" /> Articles
      </NavLink>
      <NavLink to="/contacts" className={({ isActive }) => isActive ? "active-link" : ""} onClick={onClose}>
        <img src={contact} alt="" /> Contacts
      </NavLink>
      <NavLink to="/settings" className={({ isActive }) => isActive ? "active-link" : ""} onClick={onClose}>
        <img src={settings} alt="" /> Settings
      </NavLink>
      <button onClick={handleLogout} className="logout-btn">
        <img src={logout} alt="" /> Logout
      </button>

      <div className='subtitle'>
        <div className="sidebarsearch">
            <img src={search} alt="Search" className="search-icon" />
            <input type='text' placeholder='Search for something' aria-label='Search' />
        </div>
        <div className='sidebar-container22'>
          <img src={bell} alt="" />
        </div>
      </div>

    </div>
  );
};

export default Sidebar;
