import React, { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Dashboard from './Dashboard';
import Audits from './Audits';
import Clients from './Clients';
import Articles from './Articles';
import Contacts from './Contacts';
import Settings from './Settings';
import Login from './Login';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('isAuthenticated') === 'true');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); 

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated') === 'true';
    setIsAuthenticated(authStatus);
  }, []);

  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  return (
    <div className="app-container">
      {isAuthenticated && !isLoginPage && <Navbar onMenuClick={toggleSidebar} />}
      <div className="main-layout">
        
        {isAuthenticated && !isLoginPage && (<Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />)}
        <main className="content">
          <Routes>
            <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
            <Route path="/" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/audits" element={isAuthenticated ? <Audits /> : <Navigate to="/login" />} />
            <Route path="/clients" element={isAuthenticated ? <Clients /> : <Navigate to="/login" />} />
            <Route path="/articles" element={isAuthenticated ? <Articles /> : <Navigate to="/login" />} />
            <Route path="/contacts" element={isAuthenticated ? <Contacts /> : <Navigate to="/login" />} />
            <Route path="/settings" element={isAuthenticated ? <Settings /> : <Navigate to="/login" />} />
            <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;
