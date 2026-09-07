import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { userApi } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function ProfileModal({ isOpen, onClose }) {
  const { user, setUser } = useAuth();
  const [profile, setProfile] = useState({ username: '', email: '', bio: '', phone: '', profilePicture: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (isOpen && user?.id) {
      userApi.get(`/users/${user.id}`).then(res => {
        setProfile(res.data);
      }).catch(err => console.error("Failed to fetch profile", err));
    }
  }, [isOpen, user?.id]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = async (field, endpoint, payload) => {
    setLoading(true);
    setMessage('');
    try {
      await userApi.put(`/users/${endpoint}`, payload);
      setMessage(`Updated successfully`);
      
      if (field === 'name') {
        setUser(prev => ({ ...prev, username: payload.name }));
      }
    } catch (err) {
      setMessage(`Failed to update`);
    }
    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Profile</h2>
          <button className="btn-icon" onClick={onClose}><X size={24} /></button>
        </div>
        
        {message && <div style={{ marginBottom: '10px', color: 'var(--primary-color)' }}>{message}</div>}

        <div className="profile-section">
          <div className="input-group">
            <label>Name</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input name="username" value={profile.username || ''} onChange={handleChange} />
              <button disabled={loading} onClick={() => handleSave('name', 'name', { name: profile.username })}>Save</button>
            </div>
          </div>

          <div className="input-group">
            <label>Bio</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input name="bio" value={profile.bio || ''} onChange={handleChange} />
              <button disabled={loading} onClick={() => handleSave('bio', 'bio', { bio: profile.bio })}>Save</button>
            </div>
          </div>

          <div className="input-group">
            <label>Phone</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input name="phone" value={profile.phone || ''} onChange={handleChange} />
              <button disabled={loading} onClick={() => handleSave('phone', 'phone', { phone: profile.phone })}>Save</button>
            </div>
          </div>

          <div className="input-group">
            <label>Profile Picture URL</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input name="profilePicture" value={profile.profilePicture || ''} onChange={handleChange} />
              <button disabled={loading} onClick={() => handleSave('profilePicture', 'profile-picture', { profilePicture: profile.profilePicture })}>Save</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
