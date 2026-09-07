import { useState, useEffect, useRef } from 'react';
import { Send, Paperclip, MoreVertical, Smile, Search, Info } from 'lucide-react';
import EmojiPicker from 'emoji-picker-react';
import { chatApi } from '../../services/api';
import { useWebSocket } from '../../context/WebSocketContext';
import GroupInfoModal from './GroupInfoModal';

export default function ChatArea({ conversation, currentUser, setActiveConversation, setConversations }) {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const messagesEndRef = useRef(null);
  const { stompClient, isConnected } = useWebSocket();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDeleteConversation = async (convId) => {
    try {
      await chatApi.delete(`/conversations/${convId}`);
      setActiveConversation(null);
      setConversations(prev => prev.filter(c => c.id !== convId));
    } catch (err) {
      console.error("Failed to delete conversation", err);
      alert("Failed to delete conversation: " + (err.response?.data?.message || err.message));
    }
  };

  const sortMessages = (items) => {
    return [...items].sort((a, b) => {
      const timeA = new Date(a.createdAt || a.timestamp || 0).getTime();
      const timeB = new Date(b.createdAt || b.timestamp || 0).getTime();
      if (timeA !== timeB) return timeA - timeB;
      return (a.id || 0) - (b.id || 0);
    });
  };

  const fetchMessages = () => {
    if (conversation?.id) {
      chatApi.get(`/messages/conversation/${conversation.id}`)
        .then(res => {
          const apiData = res.data?.data || res.data;
          const rawList = Array.isArray(apiData?.content) ? apiData.content : (Array.isArray(apiData) ? apiData : []);
          const sortedList = sortMessages(rawList);
          setMessages(prev => {
            if (JSON.stringify(prev) !== JSON.stringify(sortedList)) {
              setTimeout(scrollToBottom, 50);
              return sortedList;
            }
            return prev;
          });
        })
        .catch(err => console.error("Failed to fetch messages", err));
    } else if (conversation?.isNew) {
      setMessages([]);
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 1500);
    return () => clearInterval(interval);
  }, [conversation?.id, conversation?.isNew]);

  useEffect(() => {
    let subscription = null;
    if (isConnected && stompClient && conversation?.id) {
      subscription = stompClient.subscribe(`/topic/conversations/${conversation.id}`, (message) => {
        if (message.body) {
          const newMsg = JSON.parse(message.body);
          const msgData = newMsg.message || newMsg;
          setMessages(prev => {
            if (!prev.find(m => m.id === msgData.id)) {
              return sortMessages([...prev, msgData]);
            }
            return prev;
          });
          setTimeout(scrollToBottom, 100);
        }
      });
    }
    return () => {
      if (subscription) subscription.unsubscribe();
    };
  }, [isConnected, stompClient, conversation?.id]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    try {
      let currentConvId = conversation.id;
      const currentUserId = currentUser?.id || localStorage.getItem('userId');

      if (conversation.isNew && !currentConvId) {
        const convRes = await chatApi.post('/conversations/private', {
          user1Id: Number(currentUserId),
          user2Id: Number(conversation.otherUser.id)
        });
        const newConv = convRes.data;
        currentConvId = newConv.id;
        setActiveConversation(newConv);
        setConversations(prev => [newConv, ...prev.filter(c => c.id !== newConv.id)]);
      }

      const messageData = {
        conversationId: currentConvId,
        content: inputText,
        messageType: 'TEXT'
      };

      const res = await chatApi.post('/messages', messageData);
      const newMessage = res.data?.data || res.data;
      setMessages(prev => {
        if (!prev.find(m => m.id === newMessage.id)) {
          return sortMessages([...prev, newMessage]);
        }
        return prev;
      });
      setInputText('');
      setTimeout(scrollToBottom, 100);
    } catch (err) {
      console.error("Failed to send message", err);
      alert('Failed to send message: ' + (err.response?.data?.message || err.message));
    }
  };

  const getInitials = (name) => {
    return name ? name.substring(0, 2).toUpperCase() : 'C';
  };

  const [groupMembers, setGroupMembers] = useState(conversation?.members || []);

  const SENDER_COLORS = [
    '#53bdeb', '#00a884', '#eb6e50', '#a855f7', '#ec4899', '#eab308', '#06b6d4', '#f97316'
  ];

  const getSenderColor = (senderId) => {
    const num = Number(senderId) || 0;
    return SENDER_COLORS[num % SENDER_COLORS.length];
  };

  const getSenderName = (senderId) => {
    if (!senderId) return 'Member';
    const foundMember = groupMembers?.find(m => String(m.id) === String(senderId)) ||
                        conversation?.members?.find(m => String(m.id) === String(senderId));
    if (foundMember) return foundMember.username || foundMember.name || foundMember.email;
    return `User ${senderId}`;
  };

  useEffect(() => {
    if (conversation?.id) {
      if (conversation.members && conversation.members.length > 0) {
        setGroupMembers(conversation.members);
      } else {
        chatApi.get(`/conversations/${conversation.id}`)
          .then(res => {
            if (res.data?.members) {
              setGroupMembers(res.data.members);
            }
          })
          .catch(err => console.error("Failed to fetch conversation members", err));
      }
    } else {
      setGroupMembers([]);
    }
  }, [conversation?.id]);

  return (
    <div className="chat-window">
      <div className="chat-header">
        <div 
          style={{ display: 'flex', alignItems: 'center', flex: 1, cursor: 'pointer' }}
          onClick={() => setIsInfoOpen(true)}
          title="Click to view info and group members"
        >
          <div className="user-avatar">
            {getInitials(conversation.name || conversation.otherUser?.username)}
          </div>
          <div className="conversation-info">
            <div className="conversation-name">
              {conversation.name || conversation.otherUser?.username || 'Chat'}
            </div>
            <div className="conversation-time">
              {conversation.type === 'GROUP' ? 'Group • Tap for info & members' : (conversation.isOnline ? 'Online' : 'Offline')}
            </div>
          </div>
        </div>
        <div style={{display: 'flex', gap: '8px'}}>
          <button className="btn-icon" onClick={() => setIsInfoOpen(true)} title="View Info / Members"><Info size={20} /></button>
          <button className="btn-icon" onClick={() => setIsInfoOpen(true)} title="More Options"><MoreVertical size={20} /></button>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((msg, index) => {
          const isMine = String(msg.senderId) === myId;
          const timeString = msg.createdAt || msg.timestamp;
          const isGroup = conversation?.type === 'GROUP';
          const senderName = getSenderName(msg.senderId);
          const senderColor = getSenderColor(msg.senderId);

          return (
            <div 
              key={msg.id || index} 
              className={`message-bubble ${isMine ? 'message-out' : 'message-in'}`}
              onContextMenu={async (e) => {
                if (!isMine) return;
                e.preventDefault();
                const action = window.prompt("Action: 1 to Edit, 2 to Delete");
                if (action === '1') {
                  const newText = window.prompt("New content:", msg.content);
                  if (newText && newText !== msg.content) {
                    try {
                      await chatApi.put(`/messages/${msg.id}`, { content: newText });
                      setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, content: newText } : m));
                    } catch(err) { alert("Failed to edit"); }
                  }
                } else if (action === '2') {
                  try {
                    await chatApi.delete(`/messages/${msg.id}`);
                    setMessages(prev => prev.filter(m => m.id !== msg.id));
                  } catch(err) { alert("Failed to delete"); }
                }
              }}
            >
              {isGroup && !isMine && (
                <div 
                  className="message-sender" 
                  style={{ 
                    fontSize: '12.5px', 
                    fontWeight: '600', 
                    color: senderColor, 
                    marginBottom: '3px',
                    lineHeight: '1.2'
                  }}
                >
                  {senderName}
                </div>
              )}
              <div className="message-content">{msg.deleted ? <i>This message was deleted</i> : msg.content}</div>
              <div className="message-time">
                {timeString ? new Date(timeString).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area" style={{ position: 'relative' }}>
        {showEmojiPicker && (
          <div style={{ position: 'absolute', bottom: '60px', left: '20px', zIndex: 1000 }}>
            <EmojiPicker onEmojiClick={(emojiData) => setInputText(prev => prev + emojiData.emoji)} />
          </div>
        )}
        <button className="btn-icon" onClick={() => setShowEmojiPicker(!showEmojiPicker)}><Smile size={24} /></button>
        <button className="btn-icon" onClick={() => alert('File sharing is currently not supported by the backend.')}><Paperclip size={24} /></button>
        <div className="chat-input-wrapper">
          <textarea 
            placeholder="Type a message"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            rows="1"
          />
        </div>
        <button className="btn-icon" onClick={handleSendMessage}><Send size={24} color={inputText.trim() ? "var(--primary-color)" : "var(--text-muted)"} /></button>
      </div>

      <GroupInfoModal 
        isOpen={isInfoOpen} 
        onClose={() => setIsInfoOpen(false)} 
        conversation={conversation} 
        currentUser={currentUser} 
        onDeleteChat={handleDeleteConversation} 
      />
    </div>
  );
}
