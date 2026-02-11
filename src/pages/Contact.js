import React from "react";
import "./pages.css";

// Social media icons (hosted URLs)
const socialIcons = {
  google: "https://cdn-icons-png.flaticon.com/512/270/270798.png",
  twitter: "https://cdn-icons-png.flaticon.com/512/733/733579.png",
  instagram: "https://cdn-icons-png.flaticon.com/512/174/174855.png",
  facebook: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
  linkedin: "https://cdn-icons-png.flaticon.com/512/174/174857.png",
};

export default function Contact() {
  return (
    <div className="page contact-page">
      <h1>Contact Us</h1>

      {/* Company Info */}
      <div className="company-info">
        <p>
          Welcome to <strong>Our Company</strong>! We provide top-notch services
          and solutions to help your business grow. Reach out to us anytime.
        </p>
        <p><strong>Address:</strong> 123 Business Street, City, Country</p>
        <p><strong>Working Hours:</strong> Mon-Fri 9:00 AM - 6:00 PM</p>
      </div>

      {/* Contact Information */}
      <div className="contact-info">
        <div className="info-item">
          <h3>📞 Mobile</h3>
          <p>+91 9876543210</p>
        </div>

        <div className="info-item">
          <h3>📧 Email</h3>
          <p>info@company.com</p>
        </div>

        <div className="info-item">
          <h3>🌐 Social Links</h3>
          <div className="social-links">
            <a href="https://www.google.com" target="_blank" rel="noopener noreferrer">
              <img src={socialIcons.google} alt="Google" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <img src={socialIcons.twitter} alt="Twitter" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <img src={socialIcons.instagram} alt="Instagram" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <img src={socialIcons.facebook} alt="Facebook" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <img src={socialIcons.linkedin} alt="LinkedIn" />
            </a>
          </div>
        </div>
      </div>

      {/* Additional Valuable Content */}
      <div className="additional-content">
        <h3>Why Contact Us?</h3>
        <ul>
          <li>Get expert advice for your business solutions.</li>
          <li>Quick support and consultation.</li>
          <li>Stay updated with latest products and services.</li>
          <li>Customized solutions tailored for your needs.</li>
          <li>Professional guidance from experienced team members.</li>
        </ul>
      </div>
    </div>
  );
}
