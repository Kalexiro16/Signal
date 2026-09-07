package com.chatapp.userservice.dto;

import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UpdatePhoneRequest {

    @Pattern(regexp = "^[0-9+\\-() ]{7,20}$", message = "phone number format is invalid")
    private String phone;
}
