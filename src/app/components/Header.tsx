'use client'

import React, { useState, useEffect } from "react";
import './Header.css';
import Nav from './Nav';
import BookingBtn from "./BookingBtn";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<string>('#home');

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);
  
  const handleLogoClick = () => {
    // Always toggle menu on mobile devices
    if (window.innerWidth <= 768) {
      toggleMenu();
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Always default to home on refresh
      if (window.location.hash !== '#home') {
        window.location.hash = '#home';
      }
      setActiveLink('#home');

      // Scroll spy functionality
      const handleScroll = () => {
        const sections = ['#home', '#about', '#menu', '#reservation', '#contact'];
        const scrollPosition = window.scrollY + 100; // Offset for header height

        for (const section of sections) {
          const element = document.querySelector(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            const elementTop = rect.top + window.scrollY;
            const elementBottom = elementTop + rect.height;

            if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
              setActiveLink(section);
              break;
            }
          }
        }
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handleNavClick = (hash: string) => {
    setActiveLink(hash);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="logo" onClick={handleLogoClick}>
          <img 
            src="/Logo1.png" 
            alt="Restaurant Logo" 
          />
        </div>

        <Nav activeLink={activeLink} onNavClick={handleNavClick} />
        <BookingBtn/>
      </div>

      {/* Mobile drawer */}
      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-content">
        <div className="logo" onClick={handleLogoClick}>
          <img 
            src="/Logo1.png" 
            alt="Restaurant Logo" 
          />
          </div>
          <Nav
            activeLink={activeLink}
            onNavClick={(hash) => { handleNavClick(hash); closeMenu(); }}
            containerClassName="mobile-nav-links"
          />
        </div>
      </div>
      <div className={`backdrop ${menuOpen ? 'show' : ''}`} onClick={closeMenu}></div>
    </header>
  )
}
