package com.chatapp.messageservice.dto.websocket;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReadReceiptDto {
    private Long conversationId;
    private Long messageId;
    private Long userId;
}
