import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { chatApi } from '../services/api';
import Sidebar from '../components/chat/Sidebar';
import ChatArea from '../components/chat/ChatArea';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [activeConversation, setActiveConversation] = useState(null);
  const [conversations, setConversations] = useState([]);

  const fetchConversations = async () => {
    const currentUserId = user?.id || localStorage.getItem('userId');
    if (!currentUserId) return;

    try {
      const res = await chatApi.get(`/conversations/users/${currentUserId}`);
      const rawList = Array.isArray(res.data) ? res.data : [];

      const enriched = await Promise.all(
        rawList.map(async (conv) => {
          try {
            const detailRes = await chatApi.get(`/conversations/${conv.id}`);
            const detail = detailRes.data;
            let otherUser = null;
            if (detail?.members) {
              otherUser = detail.members.find(m => String(m.id) !== String(currentUserId));
            }
            const displayName = detail?.name || otherUser?.username || otherUser?.email || conv.name || `Chat #${conv.id}`;
            return {
              ...conv,
              name: displayName,
              otherUser: otherUser,
              members: detail?.members
            };
          } catch (e) {
            return conv;
          }
        })
      );
      
      setConversations(enriched);
    } catch (err) {
      console.error("Failed to fetch conversations", err);
    }
  };

  useEffect(() => {
    fetchConversations();
    const interval = setInterval(fetchConversations, 2500);
    return () => clearInterval(interval);
  }, [user?.id]);

  return (
    <div className="app-container">
      <Sidebar 
        conversations={conversations} 
        activeConversation={activeConversation}
        setActiveConversation={setActiveConversation}
        user={user}
        onLogout={logout}
      />
      {activeConversation ? (
        <ChatArea 
          conversation={activeConversation} 
          currentUser={user} 
          setActiveConversation={setActiveConversation}
          setConversations={setConversations}
        />
      ) : (
        <div className="empty-chat">
          <svg viewBox="0 0 100 100" width="120" height="120" style={{fill: 'var(--border-light)'}}>
            <path d="M50 10C27.9 10 10 27.9 10 50c0 8.5 2.6 16.4 7.2 23L15 90l17-2.2c6.6 4.6 14.5 7.2 23 7.2 22.1 0 40-17.9 40-40S72.1 10 50 10zm0 72c-7.3 0-14.2-2.1-20.1-5.7l-12.8 1.7 1.7-12.8C15.1 59.2 13 52.3 13 50c0-20.4 16.6-37 37-37s37 16.6 37 37-16.6 37-37 37z" />
          </svg>
          <h1>Connectify Web</h1>
          <p>Select a conversation or search for a user to start messaging. Your messages are private and secure.</p>
        </div>
      )}
    </div>
  );
}
