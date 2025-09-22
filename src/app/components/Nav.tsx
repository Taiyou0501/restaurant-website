'use client'

import React from "react";
import './Nav.css';

type NavProps = {
  activeLink: string;
  onNavClick: (hash: string) => void;
  containerClassName?: string;
};

export default function Nav({ activeLink, onNavClick, containerClassName = 'nav' }: NavProps) {
  const smoothScrollTo = (targetElement: Element, duration: number = 1000) => {
    const headerHeight = 80;
    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime: number | null = null;

    const animation = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) requestAnimationFrame(animation);
    };

    requestAnimationFrame(animation);
  };

  const easeInOutQuad = (t: number, b: number, c: number, d: number) => {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    onNavClick(hash);
    
    const element = document.querySelector(hash);
    if (element) {
      smoothScrollTo(element, 1200); // 1.2 second smooth scroll
    }
  };

  return (
    <nav className={containerClassName}>
      <a
        href="#home"
        className={`nav-link ${activeLink === '#home' ? 'active' : ''}`}
        onClick={(e) => handleNavClick(e, '#home')}
      >Home</a>
      <a
        href="#about"
        className={`nav-link ${activeLink === '#about' ? 'active' : ''}`}
        onClick={(e) => handleNavClick(e, '#about')}
      >About us</a>
      <a
        href="#menu"
        className={`nav-link ${activeLink === '#menu' ? 'active' : ''}`}
        onClick={(e) => handleNavClick(e, '#menu')}
      >Menu</a>
      <a
        href="#reservation"
        className={`nav-link ${activeLink === '#reservation' ? 'active' : ''}`}
        onClick={(e) => handleNavClick(e, '#reservation')}
      >Reservation</a>
      <a
        href="#contact"
        className={`nav-link ${activeLink === '#contact' ? 'active' : ''}`}
        onClick={(e) => handleNavClick(e, '#contact')}
      >Contact</a>
    </nav>
  );
}


