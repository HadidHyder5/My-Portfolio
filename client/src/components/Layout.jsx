import React from 'react';
import { Link } from 'react-router-dom';
import './Layout.css';

export default function Layout() {
  return (
    <>
      <header className="header">
        <div className="logo">
          <div className="logo-shape">
            <span>YP</span> {/* Replace with your initials */}
          </div>
          <h1>My Portfolio</h1>
        </div>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/education">Education</Link>
          <Link to="/project">Projects</Link>
          <Link to="/services">Services</Link> {/* Add this link */}
          <Link to="/contact">Contact</Link>
        </nav>
      </header>
      <hr />
    </>
  );
}