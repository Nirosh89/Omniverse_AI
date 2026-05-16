import React, { useState, useEffect } from 'react';
import Sidebar from '../sidebar/sidebar';
import ChatInput from '../ChatInput/ChatInput';
import './Chat.css';

function Chat() {
  const [messages, setMessages] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [selectedMode, setSelectedMode] = useState(null);
  const [availableModes, setAvailableModes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch available modes on component mount
  useEffect(() => {
    fetchModes();
  }, []);

  const fetchModes = async () => {
    try {
      const response = await fetch('http://localhost:5432/api/modes');
      const data = await response.json();
      setAvailableModes(data.modes);
    } catch (error) {
      console.error('Error fetching modes:', error);
    }
  };

  const handleSendMessage = async (message) => {
    const newMessage = {
      id: Date.now(),
      text: message,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };
    
    setMessages(prev => [...prev, newMessage]);
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5432/api/datafeed', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message,
          mode: selectedMode
        }),
      });

      const data = await response.json();

      if (data.success) {
        const botMessage = {
          id: Date.now() + 1,
          text: data.message,
          sender: 'bot',
          timestamp: new Date().toISOString(),
          detectedMode: data.detectedMode,
          modeData: data.modeData
        };
        
        setMessages(prev => [...prev, botMessage]);
        
        // Auto-select detected mode if not already selected
        if (data.detectedMode && !selectedMode) {
          setSelectedMode(data.detectedMode);
        }
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Sorry, there was an error processing your message. Please try again.',
        sender: 'bot',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDocumentUpload = (files) => {
    const fileArray = Array.from(files);
    const newFiles = fileArray.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      file: file,
    }));
    
    setUploadedFiles(prev => [...prev, ...newFiles]);
    
    // Here you would typically process and upload the files
    console.log('Files uploaded:', newFiles);
  };

  const handleModeSelect = (modeId) => {
    setSelectedMode(modeId === selectedMode ? null : modeId);
  };

  const handleNewChat = () => {
    setMessages([]);
    setUploadedFiles([]);
    setSelectedMode(null);
  };

  return (
    <div className="chat-container">
      <Sidebar />
      
      <div className="chat-main">
        <div className="chat-header">
          <h1>Omniverse AI Assistant</h1>
          <div className="chat-header-actions">
            <button className="new-chat-btn" onClick={handleNewChat}>
              <span className="new-chat-icon">➕</span>
              <span>New Chat</span>
            </button>
            <div className="chat-status">
              <span className="status-dot online"></span>
              <span>Online</span>
            </div>
          </div>
        </div>

        {/* Mode Selection Bar */}
        {availableModes.length > 0 && (
          <div className="mode-selection-bar">
            <div className="mode-label">Select Mode:</div>
            <div className="mode-buttons">
              {availableModes.map(mode => (
                <button
                  key={mode.id}
                  className={`mode-button ${selectedMode === mode.id ? 'active' : ''}`}
                  onClick={() => handleModeSelect(mode.id)}
                  title={mode.description}
                >
                  <span className="mode-icon">{mode.icon}</span>
                  <span className="mode-text">{mode.text}</span>
                </button>
              ))}
            </div>
            {selectedMode && (
              <button 
                className="clear-mode-btn"
                onClick={() => setSelectedMode(null)}
              >
                Clear
              </button>
            )}
          </div>
        )}

        <div className="chat-messages">
          {messages.length === 0 ? (
            <div className="welcome-message">
              <div className="welcome-icon">🤖</div>
              <h2>Welcome to Omniverse AI</h2>
              <p>Start a conversation by typing a message, using voice input, or uploading documents.</p>
              <div className="feature-cards">
                <div className="feature-card">
                  <span className="feature-icon">🎤</span>
                  <span>Voice Input</span>
                </div>
                <div className="feature-card">
                  <span className="feature-icon">📎</span>
                  <span>Document Upload</span>
                </div>
                <div className="feature-card">
                  <span className="feature-icon">💬</span>
                  <span>Smart Responses</span>
                </div>
              </div>
              {availableModes.length > 0 && (
                <div className="modes-intro">
                  <h3>Available Modes:</h3>
                  <div className="modes-grid">
                    {availableModes.map(mode => (
                      <div key={mode.id} className="mode-intro-card">
                        <span className="mode-intro-icon">{mode.icon}</span>
                        <div className="mode-intro-info">
                          <div className="mode-intro-name">{mode.text}</div>
                          <div className="mode-intro-desc">{mode.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            messages.map(message => (
              <div key={message.id} className={`message ${message.sender}`}>
                <div className="message-content">
                  {message.text}
                </div>
                {message.detectedMode && message.modeData && (
                  <div className="message-mode-info">
                    <span className="mode-badge">
                      {message.modeData.icon} {message.modeData.text}
                    </span>
                  </div>
                )}
                <div className="message-timestamp">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </div>
              </div>
            ))
          )}
          
          {isLoading && (
            <div className="message bot loading">
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          
          {uploadedFiles.length > 0 && (
            <div className="uploaded-files">
              <h4>Uploaded Files:</h4>
              {uploadedFiles.map(file => (
                <div key={file.id} className="file-item">
                  <span className="file-icon">📄</span>
                  <span className="file-name">{file.name}</span>
                  <span className="file-size">({(file.size / 1024).toFixed(1)} KB)</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="chat-input-section">
          <ChatInput 
            onSendMessage={handleSendMessage}
            onDocumentUpload={handleDocumentUpload}
            disabled={isLoading}
          />
        </div>
      </div>
    </div>
  );
}

export default Chat;
