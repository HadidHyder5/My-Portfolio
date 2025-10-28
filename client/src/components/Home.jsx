import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home-container">
      <section className="hero">
        <h2>Welcome to My Portfolio</h2>
        <p className="mission-statement">
          "Creating innovative web solutions with modern technologies and clean code."
        </p>
        <div className="cta-buttons">
          <Link to="/about" className="cta-button primary">
            Learn More About Me
          </Link>
          <Link to="/project" className="cta-button secondary">
            View My Projects
          </Link>
        </div>
      </section>
      
      <section className="quick-links">
        <h3>Explore My Portfolio</h3>
        <div className="link-cards">
          <Link to="/about" className="link-card">
            <h4>About Me</h4>
            <p>Get to know me better</p>
          </Link>
          <Link to="/project" className="link-card">
            <h4>Projects</h4>
            <p>See my work</p>
          </Link>
          <Link to="/contact" className="link-card">
            <h4>Contact</h4>
            <p>Get in touch</p>
          </Link>
        </div>
      </section>
    </div>
  );
}