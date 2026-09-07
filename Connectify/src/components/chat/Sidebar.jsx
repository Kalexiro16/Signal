import { useState } from 'react';
import { Search, LogOut, MoreVertical, MessageSquarePlus, Users } from 'lucide-react';
import { userApi, chatApi } from '../../services/api';
import ProfileModal from '../profile/ProfileModal';
import SettingsModal from '../profile/SettingsModal';
import CreateGroupModal from './CreateGroupModal';
import NewChatModal from './NewChatModal';

export default function Sidebar({ conversations, activeConversation, setActiveConversation, user, onLogout }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const [isNewChatOpen, setIsNewChatOpen] = useState(false);

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.trim().length > 0) {
      try {
        const res = await userApi.get('/users');
        const list = Array.isArray(res.data) ? res.data : [];
        const filtered = list.filter(u => 
          u.id !== user?.id && (
            (u.username && u.username.toLowerCase().includes(query.toLowerCase())) ||
            (u.email && u.email.toLowerCase().includes(query.toLowerCase()))
          )
        );
        setSearchResults(filtered);
      } catch (err) {
        console.error("Search failed", err);
      }
    } else {
      setSearchResults([]);
    }
  };

  const getInitials = (name) => {
    return name ? name.substring(0, 2).toUpperCase() : 'U';
  };

  return (
    <>
    <div className="sidebar">
      <div className="sidebar-header">
        <div 
          className="user-avatar" 
          title={user?.email || 'Profile'} 
          onClick={() => setIsProfileOpen(true)}
          style={{ cursor: 'pointer' }}
        >
          {getInitials(user?.username || user?.email)}
        </div>
        <div style={{display: 'flex', gap: '16px'}}>
          <button className="btn-icon" onClick={() => setIsCreateGroupOpen(true)} title="New Group"><Users size={20} /></button>
          <button className="btn-icon" onClick={() => setIsNewChatOpen(true)} title="New Chat"><MessageSquarePlus size={20} /></button>
          <button className="btn-icon" onClick={() => setIsSettingsOpen(true)} title="Settings"><MoreVertical size={20} /></button>
          <button className="btn-icon" onClick={onLogout} title="Logout"><LogOut size={20} /></button>
        </div>
      </div>
      
      <div className="search-container">
        <div className="search-bar">
          <Search size={18} color="var(--text-muted)" />
          <input 
            type="text" 
            placeholder="Search or start new chat" 
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>
      </div>

      <div className="conversation-list">
        {searchQuery.trim().length > 0 ? (
          searchResults.map(u => (
            <div key={u.id} className="conversation-item" onClick={() => {
              const existing = conversations.find(c => 
                c.members?.some(m => String(m.id) === String(u.id)) ||
                String(c.otherUser?.id) === String(u.id)
              );
              if (existing) {
                setActiveConversation(existing);
              } else {
                setActiveConversation({ isNew: true, otherUser: u, name: u.username || u.email });
              }
              setSearchQuery('');
            }}>
              <div className="user-avatar">{getInitials(u.username || u.email)}</div>
              <div className="conversation-info">
                <div className="conversation-name">{u.username || 'User'}</div>
                <div className="conversation-last-message">{u.email}</div>
              </div>
            </div>
          ))
        ) : (
          conversations.map(conv => (
            <div 
              key={conv.id} 
              className={`conversation-item ${activeConversation?.id === conv.id ? 'active' : ''}`}
              onClick={() => setActiveConversation(conv)}
              onContextMenu={async (e) => {
                e.preventDefault();
                const action = window.prompt("Action:\n1 for Pin\n2 for Mute\n3 for Archive\n4 for Delete Chat");
                try {
                  if (action === '1') await chatApi.put(`/conversations/${conv.id}/pin`);
                  if (action === '2') await chatApi.put(`/conversations/${conv.id}/mute`);
                  if (action === '3') await chatApi.put(`/conversations/${conv.id}/archive`);
                  if (action === '4') {
                    if (window.confirm("Are you sure you want to delete this chat?")) {
                      await chatApi.delete(`/conversations/${conv.id}`);
                      if (activeConversation?.id === conv.id) {
                        setActiveConversation(null);
                      }
                    }
                  }
                } catch(err) {
                  alert('Action failed: ' + (err.response?.data?.message || err.message));
                }
              }}
            >
              <div className="user-avatar">{getInitials(conv.name || 'Chat')}</div>
              <div className="conversation-info">
                <div className="conversation-header">
                  <div className="conversation-name">{conv.name || 'Chat'}</div>
                  <div className="conversation-time">
                    {conv.lastMessageTime ? new Date(conv.lastMessageTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : ''}
                  </div>
                </div>
                <div className="conversation-last-message">
                  {conv.otherUser?.email ? `${conv.otherUser.email}` : (conv.lastMessage || 'Active chat')}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
    <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
    <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    <CreateGroupModal 
      isOpen={isCreateGroupOpen} 
      onClose={() => setIsCreateGroupOpen(false)} 
      currentUser={user} 
      onGroupCreated={(newGroup) => {
        setActiveConversation(newGroup);
      }} 
    />
    <NewChatModal 
      isOpen={isNewChatOpen} 
      onClose={() => setIsNewChatOpen(false)} 
      currentUser={user} 
      conversations={conversations}
      onStartChat={setActiveConversation} 
    />
    </>
  );
}
