import React, { useState, useEffect } from 'react';
import Sidebar from '../Components/sidebar/sidebar';
import './profile.css';

function Profile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    bio: '',
    avatar: ''
  });

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/user/profile', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
        setFormData({
          firstname: data.user.firstname || '',
          lastname: data.user.lastname || '',
          email: data.user.email || '',
          bio: data.user.bio || '',
          avatar: data.user.avatar || ''
        });
      } else {
        setError(data.error || 'Failed to load profile');
      }
    } catch (err) {
      setError('Network error. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      firstname: user?.firstname || '',
      lastname: user?.lastname || '',
      email: user?.email || '',
      bio: user?.bio || '',
      avatar: user?.avatar || ''
    });
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/user/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          firstname: formData.firstname,
          lastname: formData.lastname,
          email: formData.email
        })
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        setIsEditing(false);
      } else {
        setError(data.error || 'Failed to update profile');
      }
    } catch (err) {
      setError('Network error. Please check your connection.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (isLoading) {
    return (
      <div className="profile-container">
        <Sidebar />
        <div className="profile-main">
          <div className="loading">Loading profile...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-container">
        <Sidebar />
        <div className="profile-main">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-container">
        <Sidebar />
        <div className="profile-main">
          <div className="loading">No user data found</div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <Sidebar />
      
      <div className="profile-main">
        <div className="profile-header">
          <h1>Profile</h1>
          {!isEditing ? (
            <button className="edit-btn" onClick={handleEdit}>
              Edit Profile
            </button>
          ) : (
            <div className="edit-actions">
              <button className="cancel-btn" onClick={handleCancel}>
                Cancel
              </button>
              <button className="save-btn" onClick={handleSave}>
                Save
              </button>
            </div>
          )}
        </div>

        <div className="profile-content">
          <div className="profile-avatar-section">
            <div className="avatar-container">
              {formData.avatar ? (
                <img src={formData.avatar} alt="Profile" className="avatar-image" />
              ) : (
                <div className="avatar-placeholder">
                  {formData.firstname ? formData.firstname.charAt(0).toUpperCase() : 'U'}
                </div>
              )}
              {isEditing && (
                <button className="avatar-upload-btn">
                  Change Avatar
                </button>
              )}
            </div>
          </div>

          <div className="profile-info-section">
            <div className="info-group">
              <label>User ID</label>
              <div className="info-value">{user.id || 'N/A'}</div>
            </div>

            <div className="info-group">
              <label>Full Name</label>
              <div className="info-value">{user.name || 'Not set'}</div>
            </div>

            

            <div className="info-group">
              <label>Email</label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="edit-input"
                />
              ) : (
                <div className="info-value">{formData.email || 'Not set'}</div>
              )}
            </div>

            <div className="info-group">
              <label>Bio</label>
              {isEditing ? (
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  className="edit-textarea"
                  rows="4"
                />
              ) : (
                <div className="info-value bio-value">
                  {formData.bio || 'No bio added yet'}
                </div>
              )}
            </div>

           
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
