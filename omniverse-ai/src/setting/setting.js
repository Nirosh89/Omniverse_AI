import React, { useState, useEffect } from 'react';
import Sidebar from '../Components/sidebar/sidebar';
import { useTheme } from '../context/ThemeContext';
import './setting.css';

function Settings() {
  const { theme, changeTheme } = useTheme();
  
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    marketing: true
  });
  
  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showEmail: false,
    showActivity: true
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  // Load saved settings on component mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('userSettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setNotifications(prev => ({ ...prev, ...settings.notifications }));
      setPrivacy(prev => ({ ...prev, ...settings.privacy }));
    }
  }, []);

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handlePrivacyChange = (key, value) => {
    setPrivacy(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleAppearanceChange = (key, value) => {
    if (key === 'theme') {
      changeTheme(value);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveMessage('');
    
    // Save all settings to localStorage
    const settingsToSave = {
      notifications,
      privacy,
      appearance: {
        theme: theme
      }
    };
    localStorage.setItem('userSettings', JSON.stringify(settingsToSave));
    
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setSaveMessage('Settings saved successfully!');
      
      // Clear message after 3 seconds
      setTimeout(() => {
        setSaveMessage('');
      }, 3000);
    }, 1000);
  };

  const handleReset = () => {
    setNotifications({
      email: true,
      push: false,
      marketing: true
    });
    setPrivacy({
      profileVisibility: 'public',
      showEmail: false,
      showActivity: true
    });
    
    // Reset theme to dark
    changeTheme('dark');
    
    setSaveMessage('Settings reset to defaults');
    
    setTimeout(() => {
      setSaveMessage('');
    }, 3000);
  };

  return (
    <div className="settings-container">
      <Sidebar />
      
      <div className="settings-main">
        <div className="settings-header">
          <h1>Settings</h1>
          <div className="settings-actions">
            <button className="reset-btn" onClick={handleReset}>
              Reset to Defaults
            </button>
            <button className="save-btn" onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </div>

        {saveMessage && (
          <div className="save-message">
            {saveMessage}
          </div>
        )}

        <div className="settings-content">
          {/* Notifications Section */}
          <div className="settings-section">
            <h2>Notifications</h2>
            <div className="settings-item">
              <div className="settings-item-info">
                <label>Email Notifications</label>
                <p>Receive email updates about your account activity</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notifications.email}
                  onChange={() => handleNotificationChange('email')}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="settings-item">
              <div className="settings-item-info">
                <label>Push Notifications</label>
                <p>Receive push notifications on your device</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notifications.push}
                  onChange={() => handleNotificationChange('push')}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="settings-item">
              <div className="settings-item-info">
                <label>Marketing Emails</label>
                <p>Receive promotional emails and updates</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notifications.marketing}
                  onChange={() => handleNotificationChange('marketing')}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>

          {/* Privacy Section */}
          <div className="settings-section">
            <h2>Privacy</h2>
            <div className="settings-item">
              <div className="settings-item-info">
                <label>Profile Visibility</label>
                <p>Control who can see your profile</p>
              </div>
              <select
                value={privacy.profileVisibility}
                onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
                className="settings-select"
              >
                <option value="public">Public</option>
                <option value="private">Private</option>
                <option value="friends">Friends Only</option>
              </select>
            </div>

            <div className="settings-item">
              <div className="settings-item-info">
                <label>Show Email</label>
                <p>Allow others to see your email address</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={privacy.showEmail}
                  onChange={() => handlePrivacyChange('showEmail', !privacy.showEmail)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="settings-item">
              <div className="settings-item-info">
                <label>Show Activity</label>
                <p>Show your recent activity to others</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={privacy.showActivity}
                  onChange={() => handlePrivacyChange('showActivity', !privacy.showActivity)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>

          {/* Appearance Section */}
          <div className="settings-section">
            <h2>Appearance</h2>
            <div className="settings-item">
              <div className="settings-item-info">
                <label>Theme</label>
                <p>Choose your preferred color theme</p>
              </div>
              <select
                value={theme}
                onChange={(e) => handleAppearanceChange('theme', e.target.value)}
                className="settings-select"
              >
                <option value="dark">Dark</option>
                <option value="light">Light</option>
              </select>
            </div>
          </div>

          {/* Account Section */}
          <div className="settings-section danger-zone">
            <h2>Danger Zone</h2>
            <div className="settings-item">
              <div className="settings-item-info">
                <label>Delete Account</label>
                <p>Permanently delete your account and all data</p>
              </div>
              <button className="danger-btn">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
