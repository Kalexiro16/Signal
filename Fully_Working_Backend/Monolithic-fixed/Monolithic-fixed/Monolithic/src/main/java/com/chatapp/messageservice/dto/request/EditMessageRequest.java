package com.chatapp.messageservice.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EditMessageRequest {

    @NotBlank(message = "content must not be blank")
    @Size(max = 5000, message = "content must not exceed 5000 characters")
    private String content;
}
