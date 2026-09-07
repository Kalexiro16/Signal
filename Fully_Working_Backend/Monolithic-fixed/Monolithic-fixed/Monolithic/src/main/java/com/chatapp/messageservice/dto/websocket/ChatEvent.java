package com.chatapp.messageservice.dto.websocket;

import com.chatapp.messageservice.dto.response.MessageResponse;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@AllArgsConstructor
@NoArgsConstructor
public class ChatEvent {

    public enum EventType {
        NEW_MESSAGE,
        MESSAGE_EDITED,
        MESSAGE_DELETED,
        STATUS_UPDATED
    }

    private EventType type;
    private Long conversationId;
    private MessageResponse message;
}
