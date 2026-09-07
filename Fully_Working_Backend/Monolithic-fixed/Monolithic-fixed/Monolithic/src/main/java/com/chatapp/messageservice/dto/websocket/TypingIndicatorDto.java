package com.chatapp.messageservice.dto.websocket;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TypingIndicatorDto {
    private Long conversationId;
    private Long userId;
    private boolean typing;
}
