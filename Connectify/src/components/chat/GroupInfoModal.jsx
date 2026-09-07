import React, { useState, useEffect } from 'react';
import { X, Users, UserCheck, Trash2 } from 'lucide-react';
import { chatApi, userApi } from '../../services/api';

export default function GroupInfoModal({ isOpen, onClose, conversation, currentUser, onDeleteChat }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && conversation?.id) {
      fetchDetails();
    }
  }, [isOpen, conversation?.id]);

  const fetchDetails = async () => {
    setLoading(true);
    try {
      const res = await chatApi.get(`/conversations/${conversation.id}`);
      setDetails(res.data);
    } catch (err) {
      console.error("Failed to fetch conversation details", err);
    }
    setLoading(false);
  };

  if (!isOpen || !conversation) return null;

  const isGroup = conversation.type === 'GROUP' || details?.type === 'GROUP';
  const members = details?.members || conversation.members || [];
  const getInitials = (name) => (name ? name.substring(0, 2).toUpperCase() : 'U');

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '420px', maxHeight: '85vh', display: 'flex', flexDirection: 'column' }}>
        <div className="modal-header">
          <h2>{isGroup ? 'Group Info' : 'Contact Info'}</h2>
          <button className="btn-icon" onClick={onClose}><X size={24} /></button>
        </div>

        <div style={{ textAlign: 'center', padding: '16px 0', borderBottom: '1px solid var(--border-light)' }}>
          <div className="user-avatar" style={{ width: '64px', height: '64px', fontSize: '24px', margin: '0 auto 12px' }}>
            {getInitials(conversation.name || 'Chat')}
          </div>
          <h3 style={{ margin: '0 0 4px', fontSize: '18px' }}>{conversation.name || 'Chat'}</h3>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '13px' }}>
            {isGroup ? `Group • ${members.length} participants` : (conversation.otherUser?.email || 'Direct message')}
          </p>
        </div>

        {isGroup && (
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 0' }}>
            <h4 style={{ margin: '0 0 12px', fontSize: '14px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {members.length} Participants
            </h4>
            {loading ? (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '16px' }}>Loading members...</div>
            ) : members.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '16px' }}>No member details available</div>
            ) : (
              members.map((m) => {
                const isMe = String(m.id) === String(currentUser?.id || localStorage.getItem('userId'));
                return (
                  <div 
                    key={m.id} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      padding: '10px 8px', 
                      borderRadius: '8px',
                      borderBottom: '1px solid #f0f0f0' 
                    }}
                  >
                    <div className="user-avatar" style={{ width: '40px', height: '40px', fontSize: '14px' }}>
                      {getInitials(m.username || 'User')}
                    </div>
                    <div style={{ marginLeft: '12px', flex: 1 }}>
                      <div style={{ fontWeight: '500', fontSize: '15px' }}>
                        {m.username || 'User'} {isMe && <span style={{ fontSize: '12px', color: 'var(--primary-color)', marginLeft: '4px' }}>(You)</span>}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {m.email || 'Member'}
                      </div>
                    </div>
                    {isMe && <UserCheck size={16} color="var(--primary-color)" />}
                  </div>
                );
              })
            )}
          </div>
        )}

        <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
          <button 
            className="btn-primary" 
            style={{ 
              backgroundColor: '#ea4335', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '8px' 
            }}
            onClick={() => {
              if (window.confirm(`Are you sure you want to delete "${conversation.name || 'this chat'}"? This cannot be undone.`)) {
                onDeleteChat(conversation.id);
                onClose();
              }
            }}
          >
            <Trash2 size={18} />
            Delete Chat
          </button>
        </div>
      </div>
    </div>
  );
}
