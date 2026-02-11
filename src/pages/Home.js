import React, { useState } from "react";
import "./pages.css";

export default function Home() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    address: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Allow only digits for mobile
    if (name === "mobile") {
      if (!/^\d*$/.test(value)) return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation: all fields required
    const { firstName, lastName, mobile, email, address } = formData;
    if (!firstName || !lastName || !mobile || !email || !address) {
      alert("Please fill all fields");
      return;
    }

    console.log("Form Data Submitted:", formData);
    setSubmitted(true);
    // Reset form (optional)
    // setFormData({ firstName: "", lastName: "", mobile: "", email: "", address: "" });
  };

  return (
    <div className="page">
      <h1>Log in / Sign Up</h1>

      {!submitted ? (
        <form className="signup-form" onSubmit={handleSubmit}>
          <label>
            First Name:
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Last Name:
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Mobile No:
            <input
              type="text"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              maxLength="10"
              placeholder="Digits only"
              required
            />
          </label>

          <label>
            Email:
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="gmail.com"
              required
            />
          </label>

          <label>
            Address:
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="full address"
              required
            ></textarea>
          </label>

          <button type="submit">Register / Sign Up</button>
        </form>
      ) : (
        <div className="success-message">
          <h2>Thank you for registering, {formData.firstName}!</h2>
          <p>We have received your details successfully.</p>
        </div>
      )}
    </div>
  );
}
