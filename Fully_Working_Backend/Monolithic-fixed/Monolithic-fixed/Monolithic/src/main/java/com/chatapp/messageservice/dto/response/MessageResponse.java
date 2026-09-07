package com.chatapp.messageservice.dto.response;

import com.chatapp.messageservice.entity.MessageType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MessageResponse {

    private Long id;
    private Long conversationId;
    private Long senderId;

    private String content;
    private MessageType messageType;
    private Long attachmentId;

    private Long parentMessageId;
    private MessageResponse parentMessagePreview;

    private Long forwardedFromMessageId;
    private Long forwardedFromConversationId;
    private boolean forwarded;

    private boolean edited;
    private boolean deleted;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    private List<MessageStatusResponse> statuses;
}
