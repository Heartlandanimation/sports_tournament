import React from 'react';
import './style.css';

const Header = () => {
  return (
    <header>
      <div className="header-container">
        <div id="main-heading">
          <h1>Main Headline</h1>
        </div>
        <nav id="main-nav">
          <button id="menu-button" aria-label="Menu">
            <span className="icon-placeholder">Menu</span>
          </button>
        </nav>
        <div className="auth-wrapper">
          <div id="log-in">Log In</div>
          <div id="sign-up">Sign Up</div>
        </div>
      </div>
    </header>
  );
}

export default Header;
