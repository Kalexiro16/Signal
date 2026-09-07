import React, { useState } from 'react';
import { X } from 'lucide-react';
import { chatApi, userApi } from '../../services/api';

export default function CreateGroupModal({ isOpen, onClose, currentUser, onGroupCreated }) {
  const [groupName, setGroupName] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSearch = async (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (q.trim().length > 0) {
      try {
        const res = await userApi.get('/users');
        const list = Array.isArray(res.data) ? res.data : [];
        setSearchResults(list.filter(u => 
          u.id !== currentUser?.id && (
            (u.username && u.username.toLowerCase().includes(q.toLowerCase())) ||
            (u.email && u.email.toLowerCase().includes(q.toLowerCase()))
          )
        ));
      } catch (err) {
        console.error(err);
      }
    } else {
      setSearchResults([]);
    }
  };

  const toggleUser = (user) => {
    if (selectedUsers.find(u => u.id === user.id)) {
      setSelectedUsers(selectedUsers.filter(u => u.id !== user.id));
    } else {
      setSelectedUsers([...selectedUsers, user]);
    }
  };

  const handleCreateGroup = async () => {
    if (!groupName || selectedUsers.length === 0) return;
    setLoading(true);
    try {
      const currentUserId = currentUser?.id || localStorage.getItem('userId');
      const allMemberIds = Array.from(new Set([
        Number(currentUserId),
        ...selectedUsers.map(u => Number(u.id))
      ])).filter(Boolean);

      const payload = {
        groupName: groupName.trim(),
        memberIds: allMemberIds
      };
      const res = await chatApi.post('/conversations/group', payload);
      onGroupCreated(res.data);
      onClose();
    } catch (err) {
      console.error("Failed to create group", err);
      alert('Failed to create group: ' + (err.response?.data?.message || err.message));
    }
    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Create Group</h2>
          <button className="btn-icon" onClick={onClose}><X size={24} /></button>
        </div>

        <div className="input-group">
          <label>Group Name</label>
          <input 
            value={groupName} 
            onChange={e => setGroupName(e.target.value)} 
            placeholder="Enter group name"
          />
        </div>

        <div className="input-group">
          <label>Add Members</label>
          <input 
            value={searchQuery} 
            onChange={handleSearch} 
            placeholder="Search users..."
          />
        </div>

        {searchResults.length > 0 && (
          <div style={{ maxHeight: '150px', overflowY: 'auto', border: '1px solid var(--border-light)', marginBottom: '16px' }}>
            {searchResults.map(u => {
              const isSelected = selectedUsers.find(su => su.id === u.id);
              return (
                <div 
                  key={u.id} 
                  onClick={() => toggleUser(u)}
                  style={{ padding: '8px', cursor: 'pointer', background: isSelected ? 'var(--message-out)' : 'white', borderBottom: '1px solid #eee' }}
                >
                  {u.username || u.email}
                </div>
              );
            })}
          </div>
        )}

        {selectedUsers.length > 0 && (
          <div style={{ marginBottom: '16px' }}>
            <h4>Selected ({selectedUsers.length})</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
              {selectedUsers.map(u => (
                <div key={u.id} style={{ background: '#eee', padding: '4px 8px', borderRadius: '12px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {u.username || u.email}
                  <X size={12} style={{ cursor: 'pointer' }} onClick={() => toggleUser(u)} />
                </div>
              ))}
            </div>
          </div>
        )}

        <button 
          className="btn-primary" 
          onClick={handleCreateGroup} 
          disabled={loading || !groupName || selectedUsers.length === 0}
        >
          {loading ? 'Creating...' : 'Create Group'}
        </button>
      </div>
    </div>
  );
}
