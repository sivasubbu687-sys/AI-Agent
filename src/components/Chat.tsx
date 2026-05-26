import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { ChatArea } from './ChatArea';
import { ChatInput } from './ChatInput';
import { runAgent } from '../services/agentService';
import '../styles/Chat.css';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export const Chat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNewChat = () => {
    setMessages([]);
    setError(null);
  };

  const handleSendMessage = async (content: string) => {
    // Check if API key is configured
    if (!import.meta.env.VITE_GOOGLE_API_KEY) {
      setError(
        'API key not configured. Please add VITE_GOOGLE_API_KEY to .env.local'
      );
      return;
    }

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      // Get response from the LangChain agent
      const response = await runAgent(content);

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('Chat error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <Sidebar onNewChat={handleNewChat} />
      <div className="chat-main">
        <ChatArea messages={messages} isEmpty={messages.length === 0} />
        <ChatInput
          onSendMessage={handleSendMessage}
          disabled={isLoading}
        />
        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
          </div>
        )}
      </div>
    </div>
  );
};
