package com.chatapp.messageservice.dto.response;

import com.chatapp.messageservice.entity.DeliveryStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MessageStatusResponse {
    private Long recipientId;
    private DeliveryStatus status;
    private LocalDateTime updatedAt;
}
