import React, { useState, useEffect } from 'react';
import { X, Shield, Lock, BellOff, UserMinus } from 'lucide-react';
import { userApi, chatApi } from '../../services/api';

export default function SettingsModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('privacy');
  const [blockedUsers, setBlockedUsers] = useState([]);
  const [searchBlockQuery, setSearchBlockQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  
  useEffect(() => {
    if (isOpen && activeTab === 'blocked') {
      fetchBlockedUsers();
    }
  }, [isOpen, activeTab]);

  const fetchBlockedUsers = async () => {
    try {
      const res = await userApi.get('/blocked');
      setBlockedUsers(res.data);
    } catch (err) {
      console.error("Failed to fetch blocked users", err);
    }
  };

  const handleSearchBlock = async (e) => {
    const q = e.target.value;
    setSearchBlockQuery(q);
    if (q.length > 2) {
      try {
        const res = await userApi.get(`/users/search?query=${q}`);
        setSearchResults(res.data);
      } catch (err) {
        console.error(err);
      }
    } else {
      setSearchResults([]);
    }
  };

  const handleBlock = async (userId) => {
    try {
      await userApi.post('/block', { blockedUserId: userId });
      setSearchBlockQuery('');
      setSearchResults([]);
      fetchBlockedUsers();
    } catch (err) {
      console.error("Failed to block user", err);
    }
  };

  const handleUnblock = async (userId) => {
    try {
      await userApi.delete(`/unblock/${userId}`);
      fetchBlockedUsers();
    } catch (err) {
      console.error("Failed to unblock", err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '500px', height: '600px', display: 'flex', flexDirection: 'column' }}>
        <div className="modal-header">
          <h2>Settings</h2>
          <button className="btn-icon" onClick={onClose}><X size={24} /></button>
        </div>
        
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-light)', marginBottom: '16px' }}>
          <div 
            style={{ padding: '8px 16px', cursor: 'pointer', borderBottom: activeTab === 'privacy' ? '2px solid var(--primary-color)' : 'none' }}
            onClick={() => setActiveTab('privacy')}
          >Privacy</div>
          <div 
            style={{ padding: '8px 16px', cursor: 'pointer', borderBottom: activeTab === 'blocked' ? '2px solid var(--primary-color)' : 'none' }}
            onClick={() => setActiveTab('blocked')}
          >Blocked Users</div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {activeTab === 'privacy' && (
            <div>
              <div className="input-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" /> Show Read Receipts
                </label>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>If turned off, you won't send or receive read receipts.</p>
              </div>
              <div className="input-group" style={{ marginTop: '20px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" /> Show Online Status
                </label>
              </div>
            </div>
          )}

          {activeTab === 'blocked' && (
            <div>
              <div className="input-group">
                <input 
                  placeholder="Search to block..." 
                  value={searchBlockQuery} 
                  onChange={handleSearchBlock} 
                />
              </div>
              {searchResults.length > 0 && (
                <div style={{ marginBottom: '16px', border: '1px solid var(--border-light)', borderRadius: '4px', maxHeight: '150px', overflowY: 'auto' }}>
                  {searchResults.map(u => (
                    <div key={u.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', borderBottom: '1px solid #eee' }}>
                      <span>{u.username || u.email}</span>
                      <button onClick={() => handleBlock(u.id)} style={{ padding: '4px 8px', background: 'var(--danger)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Block</button>
                    </div>
                  ))}
                </div>
              )}

              <h4>Blocked Contacts</h4>
              <div style={{ marginTop: '12px' }}>
                {blockedUsers.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No blocked users.</p> : null}
                {blockedUsers.map(b => (
                  <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
                    <span>{b.username || b.email}</span>
                    <button onClick={() => handleUnblock(b.id)} style={{ padding: '4px 8px', background: 'var(--text-muted)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Unblock</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
