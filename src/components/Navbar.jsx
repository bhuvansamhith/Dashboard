import React from 'react';
import './navbar.css';
import setting from './images/setting.png';
import bell from './images/bell.png';
import menu from './images/menu.png';
import { NavLink } from 'react-router-dom';

const Navbar = ({ onMenuClick }) => {
  return (
      <div className='nav-container'>
        <div className="nav-container1">
          <h1 id='logo'>Audit Ease.</h1>
          <img src={menu} alt="menu" id='menu-btn' onClick={onMenuClick} />
          <h1>Overview</h1>
        </div>
        <div className="nav-container2">
          <div className="nav-search">
            <img src="https://img.icons8.com/ios-glyphs/30/000000/search--v1.png" alt="Search" className="search-icon" />
            <input type='text' placeholder='Search for something' aria-label='Search' />
          </div>
          <div className='nav-container21'>
            <NavLink to="/settings"><img src={setting} alt="" /></NavLink>
          </div>
          <div className='nav-container22'>
            <img src={bell} alt="" />
          </div>
          <div className='nav-img'></div>
        </div>
      </div>
  );
};

export default Navbar;
