import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import "./Footer1.css";

const Footer1: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Contact Section */}
        <div className="footer-contact">
          <ul>
            <li className="footer-item">
              <FaMapMarkerAlt className="footer-icon" />
              <div>
                <strong>Hengam Street</strong>
                <br />
                Tehran, Iran
              </div>
            </li>
            <li className="footer-item">
              <FaPhoneAlt className="footer-icon" />
              <span>+1 555 123456</span>
            </li>
            <li className="footer-item">
              <FaEnvelope className="footer-icon" />
              <a href="mailto:support@company.com" className="footer-link">
                support@company.com
              </a>
            </li>
          </ul>
        </div>

        {/* About Section */}
        <div className="footer-about">
          <h3>About the company</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce
            euismod convallis velit, eu auctor lacus vehicula sit amet.
          </p>
        </div>

        {/* Social Media Section */}
        <div className="footer-social">
          <div>Social Media</div>
          <a href="#" className="footer-social-link">
            <FaFacebook size={24} />
          </a>
          <a href="#" className="footer-social-link">
            <FaTwitter size={24} />
          </a>
          <a href="#" className="footer-social-link">
            <FaLinkedin size={24} />
          </a>
          <a href="#" className="footer-social-link">
            <FaGithub size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer1;
