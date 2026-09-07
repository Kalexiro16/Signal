package com.chatapp.userservice.mapper;

import com.chatapp.userservice.dto.UserSettingsResponse;
import com.chatapp.userservice.entity.UserSettings;
import org.springframework.stereotype.Component;

@Component
public class UserSettingsMapper {

    public UserSettingsResponse toResponse(UserSettings settings) {
        return UserSettingsResponse.builder()
                .id(settings.getId())
                .authId(settings.getAuthId())
                .theme(settings.getTheme())
                .language(settings.getLanguage())
                .notificationsEnabled(settings.isNotificationsEnabled())
                .readReceiptsEnabled(settings.isReadReceiptsEnabled())
                .lastSeenVisibility(settings.getLastSeenVisibility())
                .profilePhotoVisibility(settings.getProfilePhotoVisibility())
                .onlineStatusVisibility(settings.getOnlineStatusVisibility())
                .createdAt(settings.getCreatedAt())
                .updatedAt(settings.getUpdatedAt())
                .build();
    }
}
