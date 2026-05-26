import React from 'react';
import '../styles/ChatArea.css';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface ChatAreaProps {
  messages?: Message[];
  isEmpty?: boolean;
}

export const ChatArea: React.FC<ChatAreaProps> = ({
  messages = [],
  isEmpty = true,
}) => {
  return (
    <div className="chat-area">
      {isEmpty ? (
        <div className="chat-hero">
          <div className="hero-copy">
            <span className="hero-badge">New</span>
            <h1>Ask away, Nova!</h1>
            <p>
              Your AI workspace is ready. Type a question, explore ideas, or start a new conversation.
            </p>
          </div>
        </div>
      ) : (
        <div className="messages-container">
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.role}`}>
              <div className="message-content">{message.content}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
