'use client'

import React from 'react'
import './About.css'

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-content">
          <h2>About Us</h2>
          <p>
            Welcome to our restaurant, where culinary excellence meets warm hospitality. 
            We've been serving delicious meals and creating memorable experiences for our 
            guests for over a decade.
          </p>
          <p>
            Our passionate chefs use only the finest ingredients to craft dishes that 
            celebrate both traditional flavors and innovative techniques. Every meal 
            is prepared with love and attention to detail.
          </p>
          <div className="about-features">
            <div className="feature">
              <h3>Fresh Ingredients</h3>
              <p>Locally sourced, organic produce</p>
            </div>
            <div className="feature">
              <h3>Expert Chefs</h3>
              <p>Years of culinary experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
