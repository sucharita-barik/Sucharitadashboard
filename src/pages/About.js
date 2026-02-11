import React from "react";
import "./pages.css";

export default function About() {
  return (
    <div className="page about-page">
      <h1>About Our Company</h1>

      {/* Company Vision */}
      <div className="card section">
        <h2>🌟 Our Vision</h2>
        <p>
          To be a global leader in innovative solutions, delivering
          excellence and transforming businesses through cutting-edge
          technology and dedicated service.
        </p>
      </div>

      {/* Company Mission */}
      <div className="card section">
        <h2>🎯 Our Mission</h2>
        <ul>
          <li>Provide high-quality, reliable products and services.</li>
          <li>Empower businesses to achieve their full potential.</li>
          <li>Foster innovation and creativity in every solution.</li>
          <li>Maintain ethical standards and customer trust.</li>
        </ul>
      </div>

      {/* Core Values */}
      <div className="card section">
        <h2>💎 Core Values</h2>
        <ul>
          <li>Integrity and Transparency</li>
          <li>Customer-Centric Approach</li>
          <li>Innovation and Excellence</li>
          <li>Teamwork and Collaboration</li>
          <li>Continuous Learning</li>
        </ul>
      </div>

      {/* Additional Valuable Content */}
      <div className="card section">
        <h2>🏢 About Us</h2>
        <p>
          Our company has been delivering world-class solutions for over a
          decade, helping clients across industries grow and succeed. We
          prioritize customer satisfaction, embrace technology trends, and
          cultivate a culture of innovation. Our team of experts is committed
          to providing tailored solutions to meet unique business challenges.
        </p>
      </div>
    </div>
  );
}
