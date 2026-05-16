import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";

import "./App.css";

// Auth Pages
import Login from "./auth/login";
import Register from "./register/register";

// Chat Component
import ChatUI from "./chatui/chat";

// Saved Chat Component
import SavedChat from "./saved_chat/saved_chat";

// Profile Component
import Profile from "./Profile/profile";

// Settings Component
import Settings from "./setting/setting";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/login" replace />;
};

// Public Route Component
const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  return !token ? children : <Navigate to="/dashboard" replace />;
};

// Dashboard Component - Now uses ChatUI interface
const Dashboard = () => {
  const [selectedMode, setSelectedMode] = useState(null);
  return <ChatUI selectedMode={selectedMode} setSelectedMode={setSelectedMode} />;
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />

          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />

          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/saved-chats"
            element={
              <ProtectedRoute>
                <SavedChat />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />

          {/* Catch All Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
    </ThemeProvider>
  );
}

export default App;