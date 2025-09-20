import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import './App.css';

// API base URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  // Create new session on component mount
  useEffect(() => {
    createNewSession();
  }, []);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Create new session
  const createNewSession = async () => {
    try {
      const response = await axios.post(`${API_BASE_URL}/session`);
      const newSessionId = response.data.sessionId;
      setSessionId(newSessionId);
      setMessages([]);
      setError(null);
      
      // Add welcome message
      setMessages([{
        type: 'bot',
        content: '👋 Hello! I\'m your AI news assistant. Ask me anything about recent news and current events.',
        timestamp: new Date().toISOString()
      }]);
      
    } catch (err) {
      setError('Failed to initialize chat. Please refresh the page.');
      console.error('Session creation failed:', err);
    }
  };

  // Format message content to handle markdown-style formatting
  const formatMessageContent = (content) => {
    // Convert **text** to <strong>text</strong>
    const boldFormatted = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Convert *text* to <em>text</em>
    const italicFormatted = boldFormatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    // Convert line breaks to <br> tags
    const lineBreakFormatted = italicFormatted.replace(/\n/g, '<br>');
    
    return lineBreakFormatted;
  };

  // Send message to chatbot
  const sendMessage = async () => {
    if (!inputMessage.trim() || !sessionId || isLoading) return;

    const userMessage = {
      type: 'user',
      content: inputMessage.trim(),
      timestamp: new Date().toISOString()
    };

    // Add user message to UI immediately
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/chat`, {
        sessionId,
        message: userMessage.content
      });

      const botMessage = {
        type: 'bot',
        content: response.data.response,
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (err) {
      setError('Unable to get response. Please try again.');
      console.error('Chat failed:', err);
      
      // Add error message to chat
      const errorMessage = {
        type: 'bot',
        content: '⚠️ Sorry, I\'m having trouble right now. Please try asking again.',
        timestamp: new Date().toISOString(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Reset session
  const resetSession = async () => {
    if (!sessionId) return;

    try {
      setIsLoading(true);
      await axios.delete(`${API_BASE_URL}/history/${sessionId}`);
      await createNewSession();
    } catch (err) {
      setError('Failed to reset chat. Please try again.');
      console.error('Reset failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Format timestamp
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <div className="header-content">
            <div className="brand">
              <div className="brand-icon">📰</div>
              <div className="brand-text">
                <h1>News Assistant</h1>
                <p>Stay informed with AI-powered news insights</p>
              </div>
            </div>
            <button 
              className="reset-button"
              onClick={resetSession}
              disabled={isLoading || !sessionId}
              title="Start new conversation"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12a9 9 0 01009-9 9.75 9.75 0 016.74 2.74L21 8"/>
                <path d="M21 3v5h-5"/>
                <path d="M21 12a9 9 0 01-9 9 9.75 9.75 0 01-6.74-2.74L3 16"/>
                <path d="M3 21v-5h5"/>
              </svg>
            </button>
          </div>
        </header>

        {error && (
          <div className="error-banner">
            <span>⚠️ {error}</span>
            <button onClick={() => setError(null)} className="error-close">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        )}

        <main className="chat-main">
          <div className="messages-container">
            {messages.map((message, index) => (
              <div 
                key={index}
                className={`message-wrapper ${message.type}`}
              >
                <div className={`message ${message.type} ${message.isError ? 'error' : ''}`}>
                  <div 
                    className="message-content"
                    dangerouslySetInnerHTML={{ 
                      __html: formatMessageContent(message.content) 
                    }}
                  />
                  <div className="message-time">
                    {formatTime(message.timestamp)}
                  </div>
                </div>
              </div>
            ))}
            
              {isLoading && (
                <div className="message-wrapper bot">
                  <div className="message bot loading">
                    <div className="message-content">
                      <div className="typing-indicator">
                        <div className="typing-dot"></div>
                        <div className="typing-dot"></div>
                        <div className="typing-dot"></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            
            <div ref={messagesEndRef} />
          </div>

          <div className="input-section">
            <div className="input-container">
              <div className="input-wrapper">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me about recent news, current events, technology..."
                  disabled={isLoading || !sessionId}
                  rows="1"
                />
                <button 
                  onClick={sendMessage}
                  disabled={!inputMessage.trim() || isLoading || !sessionId}
                  className="send-button"
                >
                  {isLoading ? (
                    <svg className="loading-spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12a9 9 0 11-6.219-8.56"/>
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13"></line>
                      <polygon points="22,2 15,22 11,13 2,9 22,2"></polygon>
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;