import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { userApi } from '../../services/api';

export default function NewChatModal({ isOpen, onClose, currentUser, onStartChat, conversations = [] }) {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchAllUsers();
    }
  }, [isOpen]);

  const fetchAllUsers = async () => {
    setLoading(true);
    try {
      const res = await userApi.get('/users');
      
      setUsers((res.data || []).filter(u => String(u.id) !== String(currentUser?.id)));
    } catch (err) {
      console.error("Failed to fetch users", err);
    }
    setLoading(false);
  };

  const filteredUsers = users.filter(u => 
    (u.username && u.username.toLowerCase().includes(searchQuery.toLowerCase())) || 
    (u.email && u.email.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const getInitials = (name) => {
    return name ? name.substring(0, 2).toUpperCase() : 'U';
  };

  const handleSelectContact = (u) => {
    
    const existing = conversations.find(c => 
      c.members?.some(m => String(m.id) === String(u.id)) ||
      String(c.otherUser?.id) === String(u.id)
    );

    if (existing) {
      onStartChat(existing);
    } else {
      onStartChat({ isNew: true, otherUser: u, name: u.username || u.email });
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '400px', height: '80vh', display: 'flex', flexDirection: 'column' }}>
        <div className="modal-header">
          <h2>New Chat</h2>
          <button className="btn-icon" onClick={onClose}><X size={24} /></button>
        </div>

        <div className="input-group">
          <input 
            value={searchQuery} 
            onChange={e => setSearchQuery(e.target.value)} 
            placeholder="Search contacts..."
            autoFocus
          />
        </div>

        <div style={{ flex: 1, overflowY: 'auto', marginTop: '16px' }}>
          {loading ? (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Loading contacts...</div>
          ) : filteredUsers.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No contacts found</div>
          ) : (
            filteredUsers.map(u => (
              <div 
                key={u.id} 
                className="conversation-item"
                style={{ cursor: 'pointer', padding: '12px', display: 'flex', alignItems: 'center', borderBottom: '1px solid #eee' }}
                onClick={() => handleSelectContact(u)}
              >
                <div className="user-avatar">{getInitials(u.username || u.email)}</div>
                <div style={{ marginLeft: '12px' }}>
                  <div style={{ fontWeight: '500' }}>{u.username || 'User'}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{u.email}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
