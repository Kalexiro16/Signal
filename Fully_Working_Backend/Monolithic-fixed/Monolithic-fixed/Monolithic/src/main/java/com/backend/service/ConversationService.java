package com.backend.service;

import java.util.List;

import com.backend.dto.ConversationResponse;
import com.backend.dto.CreateGroupConversationRequest;
import com.backend.dto.CreatePrivateConversationRequest;
import com.backend.entity.Conversation;

public interface ConversationService {

    Conversation createPrivateConversation(CreatePrivateConversationRequest request);
    
    Conversation createGroupConversation(CreateGroupConversationRequest request);
    
    List<Conversation> getUserConversations(Long userId);
    
    ConversationResponse getConversationById(Long conversationId);
    
    void deleteConversation(Long conversationId);
    
    void archiveConversation(Long conversationId, Long userId);
    
    void pinConversation(Long conversationId, Long userId);
    
    void muteConversation(Long conversationId, Long userId);

}