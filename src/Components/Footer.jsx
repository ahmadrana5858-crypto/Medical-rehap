import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-column">
          <h4>BITRIX24</h4>
          <a href="#">Product</a>
          <a href="#">Pricing</a>
          <a href="#">Media Kit</a>
          <a href="#">Contact Us</a>
          <a href="#">Enterprise</a>
        </div>

        <div className="footer-column">
          <h4>SUPPORT</h4>
          <a href="#">Help Desk</a>
          <a href="#">Webinars</a>
          <a href="#">How-to Videos</a>
          <a href="#">Contact Support</a>
          <a href="#">Status</a>
        </div>

        <div className="footer-column">
          <h4>RESOURCES</h4>
          <a href="#">Blog</a>
          <a href="#">Articles</a>
          <a href="#">Solutions</a>
          <a href="#">Customer Reviews</a>
          <a href="#">Alternatives</a>
        </div>

        <div className="footer-column">
          <h4>ON-PREMISE</h4>
          <a href="#">Edition</a>
          <a href="#">Download</a>
          <a href="#">Documentation</a>
          <a href="#">API</a>
          <a href="#">Developers</a>
        </div>

        <div className="footer-column">
          <h4>COMPARE TO</h4>
          <a href="#">Asana</a>
          <a href="#">ClickUp</a>
          <a href="#">Monday</a>
          <a href="#">Zoho</a>
          <a href="#">HubSpot</a>
        </div>

      </div>

      <hr />

      <div className="footer-bottom">

        <p>© 2026 Ready Computing. All Rights Reserved.</p>

        <div className="social-icons">
          <FaFacebookF />
          <FaTwitter />
          <FaYoutube />
          <FaInstagram />
          <FaLinkedinIn />
        </div>

      </div>

    </footer>
  );
}