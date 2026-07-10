import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <img
          src="https://cdn-icons-png.flaticon.com/512/2967/2967350.png"
          alt="Logo"
          className="logo-img"
        />

        <div className="logo-text">
          <h2>Ready Computing</h2>
          <span>Hospital Management</span>
        </div>
      </div>

      {/* Mobile Menu Icon */}
      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li className="dropdown">
          About ▼
          <ul className="dropdown-menu">
            <li>Ambassador Program</li>
            <li>Leadership</li>
            <li>Partnerships</li>
            <li>Memberships</li>
            <li>Careers</li>
          </ul>
        </li>

        <li className="dropdown">
          Products ▼
          <ul className="dropdown-menu">
            <li>Hospital Management</li>
            <li>Doctor Portal</li>
            <li>Patient Portal</li>
            <li>Billing System</li>
          </ul>
        </li>

        <li className="dropdown">
          Services ▼
          <ul className="dropdown-menu">
            <li>Cloud Services</li>
            <li>Cyber Security</li>
            <li>IT Support</li>
            <li>Consulting</li>
          </ul>
        </li>

        <li className="dropdown">
          Markets ▼
          <ul className="dropdown-menu">
            <li>Healthcare</li>
            <li>Education</li>
            <li>Government</li>
            <li>Finance</li>
          </ul>
        </li>

        <li className="dropdown">
          Sectors ▼
          <ul className="dropdown-menu">
            <li>Public Sector</li>
            <li>Private Sector</li>
            <li>NGOs</li>
            <li>Enterprises</li>
          </ul>
        </li>

        <li className="dropdown">
          Resources ▼
          <ul className="dropdown-menu">
            <li>Blog</li>
            <li>News</li>
            <li>Downloads</li>
            <li>Case Studies</li>
          </ul>
        </li>
      </ul>

      <button className="contact-btn">Contact</button>
    </nav>
  );
};

export default Navbar;