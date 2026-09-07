package com.chatapp.messageservice.mapper;

import com.chatapp.messageservice.dto.response.MessageResponse;
import com.chatapp.messageservice.dto.response.MessageStatusResponse;
import com.chatapp.messageservice.entity.Message;
import com.chatapp.messageservice.entity.MessageStatus;
import org.springframework.stereotype.Component;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class MessageMapper {

    public MessageResponse toResponse(Message message, List<MessageStatus> statuses, Message parentPreview) {
        return MessageResponse.builder()
                .id(message.getId())
                .conversationId(message.getConversationId())
                .senderId(message.getSenderId())
                .content(message.isDeleted() ? null : message.getContent())
                .messageType(message.getMessageType())
                .attachmentId(message.getAttachmentId())
                .parentMessageId(message.getParentMessageId())
                .parentMessagePreview(parentPreview == null ? null : toResponse(parentPreview, Collections.emptyList(), null))
                .forwardedFromMessageId(message.getForwardedFromMessageId())
                .forwardedFromConversationId(message.getForwardedFromConversationId())
                .forwarded(message.isForwarded())
                .edited(message.isEdited())
                .deleted(message.isDeleted())
                .createdAt(message.getCreatedAt())
                .updatedAt(message.getUpdatedAt())
                .statuses(statuses == null ? Collections.emptyList() : statuses.stream()
                        .map(this::toStatusResponse)
                        .collect(Collectors.toList()))
                .build();
    }

    public MessageResponse toResponse(Message message) {
        return toResponse(message, Collections.emptyList(), null);
    }

    public MessageStatusResponse toStatusResponse(MessageStatus status) {
        return MessageStatusResponse.builder()
                .recipientId(status.getRecipientId())
                .status(status.getStatus())
                .updatedAt(status.getUpdatedAt())
                .build();
    }
}
