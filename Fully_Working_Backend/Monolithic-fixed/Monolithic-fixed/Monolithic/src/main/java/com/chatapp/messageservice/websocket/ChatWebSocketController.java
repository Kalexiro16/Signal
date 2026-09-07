package com.chatapp.messageservice.websocket;

import com.chatapp.messageservice.dto.websocket.ReadReceiptDto;
import com.chatapp.messageservice.dto.websocket.TypingIndicatorDto;
import com.chatapp.messageservice.entity.DeliveryStatus;
import com.chatapp.messageservice.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
@RequiredArgsConstructor
public class ChatWebSocketController {

    private final SimpMessagingTemplate messagingTemplate;
    private final MessageService messageService;

    @MessageMapping("/chat/typing")
    public void handleTyping(TypingIndicatorDto indicator) {
        messagingTemplate.convertAndSend(
                "/topic/conversations/" + indicator.getConversationId() + "/typing",
                indicator);
    }

    @MessageMapping("/chat/read")
    public void handleReadReceipt(ReadReceiptDto receipt) {
        messageService.markStatus(receipt.getMessageId(), receipt.getUserId(), DeliveryStatus.READ);
    }
}
