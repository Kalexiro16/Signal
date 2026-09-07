package com.chatapp.userservice.dto;

import com.chatapp.userservice.entity.Theme;
import com.chatapp.userservice.entity.Visibility;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserSettingsResponse {
    private Long id;
    private String authId;
    private Theme theme;
    private String language;
    private boolean notificationsEnabled;
    private boolean readReceiptsEnabled;
    private Visibility lastSeenVisibility;
    private Visibility profilePhotoVisibility;
    private Visibility onlineStatusVisibility;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
