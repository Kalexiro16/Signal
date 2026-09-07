package com.chatapp.messageservice.dto.request;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
import java.util.Map;

@Getter
@Setter
public class ForwardMessageRequest {

    @NotNull(message = "originalMessageId is required")
    private Long originalMessageId;

    @NotEmpty(message = "at least one target conversation is required")
    private List<Long> targetConversationIds;

    private Map<Long, List<Long>> recipientIdsByConversation;
}
