package com.chatapp.messageservice.service.impl;

import com.chatapp.messageservice.dto.request.EditMessageRequest;
import com.chatapp.messageservice.dto.request.ForwardMessageRequest;
import com.chatapp.messageservice.dto.request.ReplyMessageRequest;
import com.chatapp.messageservice.dto.request.SendMessageRequest;
import com.chatapp.messageservice.dto.response.MessageResponse;
import com.chatapp.messageservice.dto.response.MessageStatusResponse;
import com.chatapp.messageservice.dto.response.PagedResponse;
import com.chatapp.messageservice.dto.websocket.ChatEvent;
import com.chatapp.messageservice.entity.DeliveryStatus;
import com.chatapp.messageservice.entity.Message;
import com.chatapp.messageservice.entity.MessageStatus;
import com.chatapp.messageservice.exception.InvalidMessageOperationException;
import com.chatapp.messageservice.exception.MessageNotFoundException;
import com.chatapp.messageservice.exception.UnauthorizedMessageActionException;
import com.chatapp.messageservice.mapper.MessageMapper;
import com.chatapp.messageservice.repository.MessageRepository;
import com.chatapp.messageservice.repository.MessageStatusRepository;
import com.chatapp.messageservice.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.CollectionUtils;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MessageServiceImpl implements MessageService {

    private final MessageRepository messageRepository;
    private final MessageStatusRepository messageStatusRepository;
    private final MessageMapper messageMapper;
    private final SimpMessagingTemplate messagingTemplate;

    @Override
    @Transactional
    public MessageResponse sendMessage(SendMessageRequest request, Long senderId) {
        validateContentOrAttachment(request.getContent(), request.getAttachmentId());

        Message message = Message.builder()
                .conversationId(request.getConversationId())
                .senderId(senderId)
                .content(request.getContent())
                .messageType(request.getMessageType())
                .attachmentId(request.getAttachmentId())
                .build();

        Message saved = messageRepository.save(message);
        List<MessageStatus> statuses = seedRecipientStatuses(saved.getId(), request.getRecipientIds(), senderId);

        MessageResponse response = messageMapper.toResponse(saved, statuses, null);
        broadcast(ChatEvent.EventType.NEW_MESSAGE, saved.getConversationId(), response);
        return response;
    }

    @Override
    public PagedResponse<MessageResponse> getConversationHistory(Long conversationId, Pageable pageable) {
        Page<Message> page = messageRepository.findByConversationIdAndDeletedFalseOrderByCreatedAtDesc(conversationId, pageable);
        Page<MessageResponse> mapped = page.map(this::toFullResponse);
        return PagedResponse.from(mapped);
    }

    @Override
    public MessageResponse getMessageById(Long id) {

        Message message = getExistingMessage(id);
        return toFullResponse(message);
    }

    @Override
    @Transactional
    public MessageResponse editMessage(Long id, EditMessageRequest request, Long requesterId) {
        Message message = getExistingMessage(id);

        if (!message.getSenderId().equals(requesterId)) {
            throw new UnauthorizedMessageActionException("Only the sender can edit this message");
        }
        if (message.isDeleted()) {
            throw new InvalidMessageOperationException("Cannot edit a deleted message");
        }

        message.setContent(request.getContent());
        message.setEdited(true);
        Message saved = messageRepository.save(message);

        MessageResponse response = toFullResponse(saved);
        broadcast(ChatEvent.EventType.MESSAGE_EDITED, saved.getConversationId(), response);
        return response;
    }

    @Override
    @Transactional
    public void deleteMessage(Long id, Long requesterId) {
        Message message = getExistingMessage(id);

        if (!message.getSenderId().equals(requesterId)) {
            throw new UnauthorizedMessageActionException("Only the sender can delete this message");
        }
        if (message.isDeleted()) {
            return; 
        }

        message.setDeleted(true);
        message.setDeletedAt(LocalDateTime.now());
        Message saved = messageRepository.save(message);

        MessageResponse response = toFullResponse(saved);
        broadcast(ChatEvent.EventType.MESSAGE_DELETED, saved.getConversationId(), response);
    }

    @Override
    @Transactional
    public MessageResponse replyToMessage(ReplyMessageRequest request, Long senderId) {
        validateContentOrAttachment(request.getContent(), request.getAttachmentId());

        Message parent = getExistingMessage(request.getParentMessageId());
        if (!parent.getConversationId().equals(request.getConversationId())) {
            throw new InvalidMessageOperationException("parentMessageId does not belong to the given conversationId");
        }

        Message reply = Message.builder()
                .conversationId(request.getConversationId())
                .senderId(senderId)
                .content(request.getContent())
                .messageType(request.getMessageType())
                .attachmentId(request.getAttachmentId())
                .parentMessageId(parent.getId())
                .build();

        Message saved = messageRepository.save(reply);
        List<MessageStatus> statuses = seedRecipientStatuses(saved.getId(), request.getRecipientIds(), senderId);

        MessageResponse response = messageMapper.toResponse(saved, statuses, parent);
        broadcast(ChatEvent.EventType.NEW_MESSAGE, saved.getConversationId(), response);
        return response;
    }

    @Override
    @Transactional
    public List<MessageResponse> forwardMessage(ForwardMessageRequest request, Long senderId) {
        Message original = getExistingMessage(request.getOriginalMessageId());

        return request.getTargetConversationIds().stream()
                .map(targetConversationId -> {
                    Message copy = Message.builder()
                            .conversationId(targetConversationId)
                            .senderId(senderId)
                            .content(original.getContent())
                            .messageType(original.getMessageType())
                            .attachmentId(original.getAttachmentId())
                            .forwardedFromMessageId(original.getId())
                            .forwardedFromConversationId(original.getConversationId())
                            .build();

                    Message saved = messageRepository.save(copy);

                    List<Long> recipients = request.getRecipientIdsByConversation() == null
                            ? null
                            : request.getRecipientIdsByConversation().get(targetConversationId);
                    List<MessageStatus> statuses = seedRecipientStatuses(saved.getId(), recipients, senderId);

                    MessageResponse response = messageMapper.toResponse(saved, statuses, null);
                    broadcast(ChatEvent.EventType.NEW_MESSAGE, targetConversationId, response);
                    return response;
                })
                .collect(Collectors.toList());
    }

    @Override
    public PagedResponse<MessageResponse> searchMessages(Long conversationId, Long senderId, String keyword, Pageable pageable) {
        if (!StringUtils.hasText(keyword) || keyword.trim().length() < 2) {
            throw new InvalidMessageOperationException("keyword must be at least 2 characters long");
        }
        Page<Message> page = messageRepository.searchMessages(conversationId, senderId, keyword.trim(), pageable);
        Page<MessageResponse> mapped = page.map(this::toFullResponse);
        return PagedResponse.from(mapped);
    }

    @Override
    @Transactional
    public void markStatus(Long messageId, Long recipientId, DeliveryStatus status) {
        Message message = getExistingMessage(messageId);

        MessageStatus statusRow = messageStatusRepository.findByMessageIdAndRecipientId(messageId, recipientId)
                .orElseGet(() -> MessageStatus.builder()
                        .messageId(messageId)
                        .recipientId(recipientId)
                        .status(DeliveryStatus.SENT)
                        .build());

        if (status.ordinal() > statusRow.getStatus().ordinal()) {
            statusRow.setStatus(status);
        }
        messageStatusRepository.save(statusRow);

        MessageResponse response = toFullResponse(message);
        broadcast(ChatEvent.EventType.STATUS_UPDATED, message.getConversationId(), response);
    }

    @Override
    public List<MessageStatusResponse> getMessageStatus(Long messageId) {
        getExistingMessage(messageId); 
        return messageStatusRepository.findByMessageId(messageId).stream()
                .map(messageMapper::toStatusResponse)
                .collect(Collectors.toList());
    }

    private Message getExistingMessage(Long id) {

        return messageRepository.findByIdAndDeletedFalse(id)
                .or(() -> messageRepository.findById(id))
                .orElseThrow(() -> new MessageNotFoundException(id));
    }

    private MessageResponse toFullResponse(Message message) {
        List<MessageStatus> statuses = messageStatusRepository.findByMessageId(message.getId());
        Message parent = message.getParentMessageId() == null
                ? null
                : messageRepository.findById(message.getParentMessageId()).orElse(null);
        return messageMapper.toResponse(message, statuses, parent);
    }

    private List<MessageStatus> seedRecipientStatuses(Long messageId, List<Long> recipientIds, Long senderId) {
        if (CollectionUtils.isEmpty(recipientIds)) {
            return List.of();
        }
        List<MessageStatus> rows = recipientIds.stream()
                .filter(recipientId -> !recipientId.equals(senderId))
                .distinct()
                .map(recipientId -> MessageStatus.builder()
                        .messageId(messageId)
                        .recipientId(recipientId)
                        .status(DeliveryStatus.SENT)
                        .build())
                .collect(Collectors.toList());
        return messageStatusRepository.saveAll(rows);
    }

    private void validateContentOrAttachment(String content, Long attachmentId) {
        if (!StringUtils.hasText(content) && attachmentId == null) {
            throw new InvalidMessageOperationException("A message must have content or an attachment");
        }
    }

    private void broadcast(ChatEvent.EventType type, Long conversationId, MessageResponse response) {
        ChatEvent event = new ChatEvent(type, conversationId, response);
        messagingTemplate.convertAndSend("/topic/conversations/" + conversationId, event);
    }
}
