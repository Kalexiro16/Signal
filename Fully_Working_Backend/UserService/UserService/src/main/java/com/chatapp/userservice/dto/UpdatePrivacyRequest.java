package com.chatapp.userservice.dto;

import com.chatapp.userservice.entity.Visibility;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UpdatePrivacyRequest {

    @NotNull(message = "lastSeenVisibility is required")
    private Visibility lastSeenVisibility;

    @NotNull(message = "profilePhotoVisibility is required")
    private Visibility profilePhotoVisibility;

    @NotNull(message = "onlineStatusVisibility is required")
    private Visibility onlineStatusVisibility;
}
