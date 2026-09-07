package com.chatapp.messageservice.service;

import com.chatapp.messageservice.dto.request.EditMessageRequest;
import com.chatapp.messageservice.dto.request.ForwardMessageRequest;
import com.chatapp.messageservice.dto.request.ReplyMessageRequest;
import com.chatapp.messageservice.dto.request.SendMessageRequest;
import com.chatapp.messageservice.dto.response.MessageResponse;
import com.chatapp.messageservice.dto.response.MessageStatusResponse;
import com.chatapp.messageservice.dto.response.PagedResponse;
import com.chatapp.messageservice.entity.DeliveryStatus;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface MessageService {

    MessageResponse sendMessage(SendMessageRequest request, Long senderId);

    PagedResponse<MessageResponse> getConversationHistory(Long conversationId, Pageable pageable);

    MessageResponse getMessageById(Long id);

    MessageResponse editMessage(Long id, EditMessageRequest request, Long requesterId);

    void deleteMessage(Long id, Long requesterId);

    MessageResponse replyToMessage(ReplyMessageRequest request, Long senderId);

    List<MessageResponse> forwardMessage(ForwardMessageRequest request, Long senderId);

    PagedResponse<MessageResponse> searchMessages(Long conversationId, Long senderId, String keyword, Pageable pageable);

    void markStatus(Long messageId, Long recipientId, DeliveryStatus status);

    List<MessageStatusResponse> getMessageStatus(Long messageId);
}
