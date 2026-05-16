import React, { useState, useRef, useEffect } from 'react';
import './ChatInput.css';

function ChatInput({ onSendMessage, onDocumentUpload }) {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const fileInputRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Initialize Web Speech API
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map(result => result[0].transcript)
          .join('');
        
        setMessage(transcript);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const handleSendMessage = () => {
    if (!message.trim()) {
      alert('Please enter the message');
      return;
    }
    onSendMessage(message);
    setMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleVoiceRecording = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in your browser. Please try Chrome or Edge.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      setIsRecording(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
      setIsRecording(true);
    }
  };

  const handleDocumentUpload = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onDocumentUpload(files);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="chat-input-container">
      <div className="chat-input-wrapper">
        {/* Document Upload Button */}
        <button 
          className="input-button document-button"
          onClick={triggerFileInput}
          title="Insert Document"
        >
          📎
        </button>
        
        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.txt,.md,.json,.csv,.xlsx,.xls"
          onChange={handleDocumentUpload}
          style={{ display: 'none' }}
        />

        {/* Text Input */}
        <textarea
          className="chat-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message or use voice input..."
          rows={1}
        />

        {/* Voice Input Button */}
        <button 
          className={`input-button voice-button ${isRecording ? 'recording' : ''}`}
          onClick={toggleVoiceRecording}
          title={isListening ? "Stop Recording" : "Start Voice Input"}
        >
          {isListening ? '🔴' : '🎤'}
        </button>

        {/* Send Button */}
        <button 
          className="input-button send-button"
          onClick={handleSendMessage}
          title="Send Message"
        >
          ➤
        </button>
      </div>

      {/* Voice Recording Indicator */}
      {isRecording && (
        <div className="voice-indicator">
          <span className="recording-dot"></span>
          Recording... Speak now
        </div>
      )}
    </div>
  );
}

export default ChatInput;
