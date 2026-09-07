package com.chatapp.messageservice.dto.request;

import com.chatapp.messageservice.entity.MessageType;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class ReplyMessageRequest {

    @NotNull(message = "conversationId is required")
    private Long conversationId;

    @NotNull(message = "parentMessageId is required")
    private Long parentMessageId;

    @Size(max = 5000, message = "content must not exceed 5000 characters")
    private String content;

    @NotNull(message = "messageType is required")
    private MessageType messageType;

    private Long attachmentId;

    private List<Long> recipientIds;
}
