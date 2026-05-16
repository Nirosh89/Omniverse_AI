import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./register.css";

function Register() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // Store authentication token
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        
        // Show success popup
        setShowSuccessPopup(true);
      } else {
        setError(data.error || "Registration failed. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleContinueToDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div className="register-container">
      <form className="form" onSubmit={handleRegister}>
        <p className="title">Register</p>

        <p className="message">
          Signup now and get full access to our app.
        </p>

        {/* First & Last Name */}
        <div className="flex">
          <label>
            <input
              className="input"
              type="text"
              name="firstname"
              value={formData.firstname}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <span>Firstname</span>
          </label>

          <label>
            <input
              className="input"
              type="text"
              name="lastname"
              value={formData.lastname}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <span>Lastname</span>
          </label>
        </div>

        {/* Email */}
        <label>
          <input
            className="input"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder=" "
            required
          />
          <span>Email</span>
        </label>

        {/* Password */}
        <label>
          <input
            className="input"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder=" "
            required
          />
          <span>Password</span>
        </label>

        {/* Confirm Password */}
        <label>
          <input
            className="input"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder=" "
            required
          />
          <span>Confirm Password</span>
        </label>

        {/* Error Message */}
        {error && (
          <div className="error-message" style={{ 
            color: '#dc2626', 
            fontSize: '14px', 
            textAlign: 'center', 
            marginBottom: '10px' 
          }}>
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button 
          type="submit" 
          className="submit" 
          disabled={isLoading}
        >
          {isLoading ? "Registering..." : "Submit"}
        </button>

        {/* Signin Link */}
        <p className="signin">
          Already have an account? <Link to="/login">Signin</Link>
        </p>
      </form>

      {/* Success Popup Modal */}
      {showSuccessPopup && (
        <div className="success-popup-overlay">
          <div className="success-popup">
            <div className="success-icon">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="40" r="40" fill="#10B981"/>
                <path d="M25 40L35 50L55 30" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2 className="success-title">Registration Successful!</h2>
            <p className="success-message">
              Welcome to Omniverse, {formData.firstname}! Your account has been created successfully.
            </p>
            <button 
              className="success-button"
              onClick={handleContinueToDashboard}
            >
              Continue to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Register;