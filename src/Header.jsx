import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <div className="logo-container">
        {/* We use a high-quality BMW logo URL */}
        <Link to="/">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg" 
            alt="BMW Logo" 
            className="logo"
          />
        </Link>
      </div>
      <nav className="nav-links">
        <Link to="/models" className="nav-link">Models</Link>
        <Link to="/electric" className="nav-link">Electric</Link>
        <Link to="/configurator" className="nav-link">Configurator</Link>
        <Link to="/discover" className="nav-link">Discover</Link>
      </nav>
    </header>
  );
};

export default Header;
