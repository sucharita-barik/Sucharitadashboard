import React, { useState } from "react";
import "./pages.css";

export default function Settings() {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
  });

  const [appearance, setAppearance] = useState({
    theme: "light",
    fontSize: "medium",
  });

  const [language, setLanguage] = useState("English");

  const [integrations, setIntegrations] = useState({
    google: true,
    slack: false,
    github: true,
  });

  const [accessibility, setAccessibility] = useState({
    highContrast: false,
    largeText: false,
  });

  const [betaFeatures, setBetaFeatures] = useState(false);

  // Handlers
  const handleNotificationsChange = (e) => {
    const { name, checked } = e.target;
    setNotifications((prev) => ({ ...prev, [name]: checked }));
  };

  const handleAppearanceChange = (e) => {
    const { name, value } = e.target;
    setAppearance((prev) => ({ ...prev, [name]: value }));
  };

  const handleLanguageChange = (e) => setLanguage(e.target.value);

  const handleIntegrationsChange = (e) => {
    const { name, checked } = e.target;
    setIntegrations((prev) => ({ ...prev, [name]: checked }));
  };

  const handleAccessibilityChange = (e) => {
    const { name, checked } = e.target;
    setAccessibility((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Settings saved successfully!");
    console.log({ notifications, appearance, language, integrations, accessibility, betaFeatures });
  };

  return (
    <div className="page settings-page">
      <h1>Dashboard Settings</h1>
      <form className="settings-form" onSubmit={handleSubmit}>
        {/* Notification Preferences */}
        <div className="setting-section">
          <h3>🔔 Notification Preferences</h3>
          <label>
            Email Notifications
            <input type="checkbox" name="email" checked={notifications.email} onChange={handleNotificationsChange} />
          </label>
          <label>
            SMS Notifications
            <input type="checkbox" name="sms" checked={notifications.sms} onChange={handleNotificationsChange} />
          </label>
          <label>
            Push Notifications
            <input type="checkbox" name="push" checked={notifications.push} onChange={handleNotificationsChange} />
          </label>
        </div>

        {/* Appearance / Theme */}
        <div className="setting-section">
          <h3>🎨 Appearance</h3>
          <label>
            Theme
            <select name="theme" value={appearance.theme} onChange={handleAppearanceChange}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="blue">Blue</option>
            </select>
          </label>
          <label>
            Font Size
            <select name="fontSize" value={appearance.fontSize} onChange={handleAppearanceChange}>
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </label>
        </div>

        {/* Language */}
        <div className="setting-section">
          <h3>🌐 Language</h3>
          <select value={language} onChange={handleLanguageChange}>
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
            <option value="Hindi">Hindi</option>
            <option value="French">French</option>
          </select>
        </div>

        {/* Connected Apps / Integrations */}
        <div className="setting-section">
          <h3>🔗 Connected Apps / Integrations</h3>
          <label>
            Google
            <input type="checkbox" name="google" checked={integrations.google} onChange={handleIntegrationsChange} />
          </label>
          <label>
            Slack
            <input type="checkbox" name="slack" checked={integrations.slack} onChange={handleIntegrationsChange} />
          </label>
          <label>
            GitHub
            <input type="checkbox" name="github" checked={integrations.github} onChange={handleIntegrationsChange} />
          </label>
        </div>

        {/* Accessibility */}
        <div className="setting-section">
          <h3>♿ Accessibility Options</h3>
          <label>
            High Contrast Mode
            <input type="checkbox" name="highContrast" checked={accessibility.highContrast} onChange={handleAccessibilityChange} />
          </label>
          <label>
            Large Text
            <input type="checkbox" name="largeText" checked={accessibility.largeText} onChange={handleAccessibilityChange} />
          </label>
        </div>

        {/* Miscellaneous */}
        <div className="setting-section">
          <h3>⚡ Miscellaneous</h3>
          <label>
            Enable Beta Features
            <input type="checkbox" checked={betaFeatures} onChange={(e) => setBetaFeatures(e.target.checked)} />
          </label>
        </div>

        <button type="submit">Save Settings</button>
      </form>
    </div>
  );
}
