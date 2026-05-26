import React, { useState } from 'react';
import { Plus, Search, BookOpen, MessageCircle, LogOut } from 'lucide-react';
import '../styles/Sidebar.css';

interface SidebarProps {
  onNewChat?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onNewChat }) => {
  const [isOpen] = useState(true);

  const chatHistory = [
    'Product launch plan',
    'React component ideas',
    'Design system checklist',
    'Deployment strategy',
  ];

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-brand">
        <div className="brand-icon">G</div>
        <div className="brand-text">
          <span>Gemini</span>
          <p>AI workspace</p>
        </div>
      </div>

      <button className="new-chat-btn" onClick={onNewChat} title="New chat">
        <Plus size={18} />
        New chat
      </button>

      <div className="sidebar-search">
        <Search size={18} />
        <input type="text" placeholder="Search chats" />
      </div>

      <div className="sidebar-content">
        <div className="history-section">
          <div className="section-title">Recents</div>
          {chatHistory.map((chat, index) => (
            <button key={index} className="chat-history-item">
              <MessageCircle size={16} />
              <span>{chat}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="profile-card">
          <div className="profile-avatar">N</div>
          <div>
            <div className="profile-name">Nova</div>
            <div className="profile-role">Edu</div>
          </div>
        </div>
        <button className="sidebar-btn" title="Logout">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
};
