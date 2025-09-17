'use client'

import React from "react";
import './Nav.css';

type NavProps = {
  activeLink: string;
  onNavClick: (hash: string) => void;
  containerClassName?: string;
};

export default function Nav({ activeLink, onNavClick, containerClassName = 'nav' }: NavProps) {
  return (
    <nav className={containerClassName}>
      <a
        href="#home"
        className={`nav-link ${activeLink === '#home' ? 'active' : ''}`}
        onClick={() => onNavClick('#home')}
      >Home</a>
      <a
        href="#about"
        className={`nav-link ${activeLink === '#about' ? 'active' : ''}`}
        onClick={() => onNavClick('#about')}
      >About us</a>
      <a
        href="#menu"
        className={`nav-link ${activeLink === '#menu' ? 'active' : ''}`}
        onClick={() => onNavClick('#menu')}
      >Menu</a>
      <a
        href="#reservation"
        className={`nav-link ${activeLink === '#reservation' ? 'active' : ''}`}
        onClick={() => onNavClick('#reservation')}
      >Reservation</a>
      <a
        href="#contact"
        className={`nav-link ${activeLink === '#contact' ? 'active' : ''}`}
        onClick={() => onNavClick('#contact')}
      >Contact</a>
    </nav>
  );
}


