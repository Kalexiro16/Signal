package com.chatapp.messageservice.dto.request;

import com.chatapp.messageservice.entity.DeliveryStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateStatusRequest {

    @NotNull(message = "status is required")
    private DeliveryStatus status;
}
