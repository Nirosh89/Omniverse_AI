import React, { useState, useEffect } from 'react';
import Sidebar from '../Components/sidebar/sidebar';
import ChatInput from '../Components/ChatInput/ChatInput';
import './chat.css';

function ChatUI({ selectedMode, setSelectedMode }) {
  const [messages, setMessages] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [sessionId, setSessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);

  // Check for restored chat on component mount
  useEffect(() => {
    const restoredChat = localStorage.getItem('restoreChat');
    if (restoredChat) {
      const chatData = JSON.parse(restoredChat);
      setMessages(chatData.messages || []);
      setUploadedFiles(chatData.uploadedFiles || []);
      setSessionId(chatData.sessionId || `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
      localStorage.removeItem('restoreChat');
    }
  }, []);

  const getModeSpecificSuggestions = () => {
    if (!selectedMode) {
      return [
        "What can you do?",
        "Give me recommendations",
        "Tell me a joke"
      ];
    }

    const modeSuggestions = {
      "Explore": ["Help me discover new topics", "What's trending in tech?", "Show me something interesting"],
      "Documentation": ["How do I use this platform?", "Where can I find guides?", "Explain the features"],
      "Plans": ["What plans are available?", "Compare subscription options", "Upgrade my plan"],
      "Writer": ["Help me write an essay", "Improve my writing style", "Generate creative content"],
      "Storyteller": ["Tell me a story", "Create a narrative", "Develop a plot"],
      "Lyricist": ["Write song lyrics", "Create a chorus", "Help with rhyme schemes"],
      "Detective": ["Solve this mystery", "Analyze this puzzle", "Find hidden clues"],
      "Game Master": ["Start a D&D adventure", "Create a quest", "Design an NPC"],
      "World Builder": ["Create a fantasy world", "Design a kingdom", "Build a universe"]
    };

    return modeSuggestions[selectedMode.id] || [
      "What can you do?",
      "Give me recommendations",
      "Tell me a joke"
    ];
  };

  const promptSuggestions = getModeSpecificSuggestions();

  const handleSendMessage = async (message) => {
    const newMessage = {
      id: Date.now(),
      text: message,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };
    
    setMessages(prev => [...prev, newMessage]);
    
    try {
      const response = await fetch('http://localhost:5000/api/datafeed', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message,
          mode: selectedMode ? selectedMode.id : null,
          sessionId: sessionId
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        const assistantMessage = {
          id: Date.now() + 1,
          text: data.message,
          sender: 'assistant',
          timestamp: new Date().toISOString(),
        };
        setMessages(prev => [...prev, assistantMessage]);
        // Auto-save chat after each message
        autoSaveChat();
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Sorry, there was an error connecting to the server. Please try again.',
        sender: 'assistant',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  const handleDocumentUpload = (files) => {
    const newFiles = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
    }));
    
    setUploadedFiles(prev => [...prev, ...newFiles]);
    
    // Here you would typically process and upload the files
    console.log('Files uploaded:', newFiles);
    
    // Auto-save chat after file upload
    autoSaveChat();
  };

  const handlePromptClick = (prompt) => {
    handleSendMessage(prompt);
  };

  const handleNewChat = () => {
    setMessages([]);
    setUploadedFiles([]);
    setSessionId(`session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
    if (selectedMode) {
      setSelectedMode(null);
    }
  };

  const autoSaveChat = async () => {
    if (messages.length === 0) {
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      return;
    }

    const chatData = {
      title: selectedMode ? `${selectedMode.text} Chat` : 'General Chat',
      date: new Date().toISOString().split('T')[0],
      preview: messages[messages.length - 1].text.substring(0, 100) + '...',
      mode: selectedMode ? selectedMode.text : 'General',
      messageCount: messages.length,
      messages: messages,
      sessionId: sessionId,
      uploadedFiles: uploadedFiles
    };

    try {
      await fetch('http://localhost:5000/api/saved-chats/auto-save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(chatData)
      });
    } catch (error) {
      console.error('Error auto-saving chat:', error);
    }
  };

  const handleSaveChat = async () => {
    if (messages.length === 0) {
      alert('No messages to save!');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in to save chats');
      return;
    }

    const chatData = {
      title: selectedMode ? `${selectedMode.text} Chat` : 'General Chat',
      date: new Date().toISOString().split('T')[0],
      preview: messages[messages.length - 1].text.substring(0, 100) + '...',
      mode: selectedMode ? selectedMode.text : 'General',
      messageCount: messages.length,
      messages: messages,
      sessionId: sessionId,
      uploadedFiles: uploadedFiles
    };

    try {
      const response = await fetch('http://localhost:5000/api/saved-chats/auto-save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(chatData)
      });

      if (response.ok) {
        alert('Chat saved successfully!');
      } else {
        alert('Failed to save chat');
      }
    } catch (error) {
      console.error('Error saving chat:', error);
      alert('Failed to save chat');
    }
  };

  return (
    <div className="chatui-container">
      <Sidebar selectedMode={selectedMode} setSelectedMode={setSelectedMode} />
      
      <div className="chatui-main">
        <div className="chatui-header">
          <h1>
            {selectedMode ? `${selectedMode.icon} ${selectedMode.text} Mode` : "AI Omniverse Chat"}
          </h1>
          <div className="header-actions">
            <button className="save-chat-btn" onClick={handleSaveChat}>
              <span>💾</span>
              <span>Save Chat</span>
            </button>
            <button className="new-chat-btn" onClick={handleNewChat}>
              <span>+</span>
              <span>New Chat</span>
            </button>
          </div>
        </div>

        <div className="chatui-messages">
          {messages.length === 0 ? (
            <div className="welcome-section">
              <div className="welcome-content">
                <h2>
                  {selectedMode 
                    ? `${selectedMode.icon} ${selectedMode.text} Mode Activated`
                    : "Welcome to Omniverse AI"
                  }
                </h2>
                <p>
                  {selectedMode 
                    ? selectedMode.description
                    : "Your smart AI companion for all things digital. Ask me anything or select a mode for tailored assistance."
                  }
                </p>
                
                <div className="prompt-suggestions">
                  {promptSuggestions.map((prompt, index) => (
                    <button 
                      key={index}
                      className="prompt-btn"
                      onClick={() => handlePromptClick(prompt)}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="message-list">
              {messages.map(message => (
                <div key={message.id} className={`message ${message.sender}`}>
                  <div 
                    className="message-content"
                    dangerouslySetInnerHTML={{ __html: message.text }}
                  />
                  <div className="message-timestamp">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))}
              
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
          )}
        </div>

        <div className="chatui-input-section">
          <ChatInput 
            onSendMessage={handleSendMessage}
            onDocumentUpload={handleDocumentUpload}
          />
        </div>
      </div>
    </div>
  );
}

export default ChatUI;