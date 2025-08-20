/* eslint-disable no-unused-vars */
/* إعدادات النافبار */
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = () => {
    setScrolled(window.scrollY > 50);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg ${styles.navbarContainer} ${scrolled ? styles.scrolled : ''}`}>
      <Link className={styles.navbarBrand} to="/">Project Manager</Link>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          <li className={`nav-item ${styles.navItem}`}>
            <Link className={`nav-link ${styles.navLink}`} to="#home">Home</Link>
          </li>
          <li className={`nav-item ${styles.navItem}`}>
            <Link className={`nav-link ${styles.navLink}`} to="#about">About Us</Link>
          </li>
          <li className={`nav-item ${styles.navItem}`}>
            <Link className={`nav-link ${styles.navLink}`} to="#services">Services</Link>
          </li>
          <li className={`nav-item ${styles.navItem}`}>
            <Link className={`nav-link ${styles.navLink}`} to="#contact">Contact Us</Link>
          </li>
          <li className={`nav-item ${styles.navItem}`}>
            <Link className={`nav-link ${styles.dashboardButton}`} to="/dashboard">Dashboard</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
