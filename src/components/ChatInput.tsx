import React, { useState } from 'react';
import { Send, Mic, Plus, Loader } from 'lucide-react';
import '../styles/ChatInput.css';

interface ChatInputProps {
  onSendMessage?: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  disabled = false,
}) => {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim() && onSendMessage && !disabled) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !disabled) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-input-card">
      <div className="chat-input-bar">
        <button type="button" className="query-pill" disabled>
          <Plus size={18} />
          <span>Ask Gemini</span>
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Ask anything"
          disabled={disabled}
          className="query-field"
        />
        <div className="query-actions">
          <span className="status-badge">
            <span className="status-dot" />
            Pro
          </span>
          <button className="mic-btn" type="button" title="Record audio" disabled={disabled}>
            <Mic size={18} />
          </button>
          <button
            className="send-btn"
            type="button"
            onClick={handleSend}
            disabled={!input.trim() || disabled}
            title="Send message"
          >
            {disabled ? <Loader size={20} className="spinner" /> : <Send size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
};
