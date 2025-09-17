'use client';

import React, { useState, useEffect } from "react";
import './TopBar.css';

export default function TopBar() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    window.addEventListener('scroll', () => {
      setScroll(window.scrollY);
    });
    return () => {
      window.removeEventListener('scroll', () => {
        setScroll(window.scrollY);
      });
    };
  }, [scroll]);

  return (
    <div 
    id="topbar"
    className={`d-flex align-items-center fixed-top ${
      scroll > 100 ? 'topbar-scrolled' : undefined
    }`}
    >
      <div className="container d-flex justify-content-center justify-content-md-between">
        <div className="contact-info d-flex align-items-center">
          <i className="bi bi-phone d-flex align-items-center">
            <span>+63 917 500 6561</span>
          </i>
          <i className="bi bi-clock d-flex align-items-center">
            <span> Mon-Fri: 8am - 12pm</span>
          </i>
        </div>
      </div>
    </div>
  )
}