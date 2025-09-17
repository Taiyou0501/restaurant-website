'use client'

import React, { useState, useEffect } from "react";
import './Header.css';
import Nav from './Nav';
import LoginBtn from "./LoginBtn";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<string>('#home');

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Always default to home on refresh
      if (window.location.hash !== '#home') {
        window.location.hash = '#home';
      }
      setActiveLink('#home');
    }
  }, []);

  const handleNavClick = (hash: string) => {
    setActiveLink(hash);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={toggleMenu}
        >
          <i className={menuOpen ? 'bi bi-x' : 'bi bi-list'}></i>
        </button>
        <div className="logo">LOGO</div>

        <Nav activeLink={activeLink} onNavClick={handleNavClick} />
        <LoginBtn/>
      </div>

      {/* Mobile drawer */}
      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-content">
          <Nav
            activeLink={activeLink}
            onNavClick={(hash) => { handleNavClick(hash); closeMenu(); }}
            containerClassName=""
          />
          <a href="#login" className="login-btn mobile-login" onClick={closeMenu}>Login</a>
        </div>
      </div>
      <div className={`backdrop ${menuOpen ? 'show' : ''}`} onClick={closeMenu}></div>
    </header>
  )
}
