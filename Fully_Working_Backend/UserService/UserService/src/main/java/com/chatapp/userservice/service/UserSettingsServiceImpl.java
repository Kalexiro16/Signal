package com.chatapp.userservice.service;

import com.chatapp.userservice.client.AuthServiceClient;
import com.chatapp.userservice.dto.*;
import com.chatapp.userservice.entity.UserSettings;
import com.chatapp.userservice.exception.AuthValidationException;
import com.chatapp.userservice.mapper.UserSettingsMapper;
import com.chatapp.userservice.repository.UserSettingsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor 
public class UserSettingsServiceImpl implements UserSettingsService {

    private final UserSettingsRepository userSettingsRepository;
    private final UserSettingsMapper userSettingsMapper;
    private final AuthServiceClient authServiceClient;

    @Override
    public UserSettingsResponse getSettings(String authId) {
        UserSettings settings = getOrCreate(authId);
        return userSettingsMapper.toResponse(settings);
    }

    @Override
    public UserSettingsResponse updateSettings(String authId, UpdateSettingsRequest request) {
        UserSettings settings = getOrCreate(authId);
        settings.setTheme(request.getTheme());
        settings.setLanguage(request.getLanguage());
        settings.setNotificationsEnabled(request.getNotificationsEnabled());
        return userSettingsMapper.toResponse(userSettingsRepository.save(settings));
    }

    @Override
    public UserSettingsResponse updatePrivacy(String authId, UpdatePrivacyRequest request) {
        UserSettings settings = getOrCreate(authId);
        settings.setLastSeenVisibility(request.getLastSeenVisibility());
        settings.setProfilePhotoVisibility(request.getProfilePhotoVisibility());
        settings.setOnlineStatusVisibility(request.getOnlineStatusVisibility());
        return userSettingsMapper.toResponse(userSettingsRepository.save(settings));
    }

    @Override
    public UserSettingsResponse updateReadReceipts(String authId, UpdateReadReceiptsRequest request) {
        UserSettings settings = getOrCreate(authId);
        settings.setReadReceiptsEnabled(request.getReadReceiptsEnabled());
        return userSettingsMapper.toResponse(userSettingsRepository.save(settings));
    }

    @Override
    public UserSettingsResponse updateTheme(String authId, UpdateThemeRequest request) {
        UserSettings settings = getOrCreate(authId);
        settings.setTheme(request.getTheme());
        return userSettingsMapper.toResponse(userSettingsRepository.save(settings));
    }

    private UserSettings getOrCreate(String authId) {
        return userSettingsRepository.findByAuthId(authId)
                .orElseGet(() -> {
                    if (!authServiceClient.isValidAuthId(authId)) {
                        throw new AuthValidationException("Auth Service could not verify this account");
                    }
                    UserSettings defaults = UserSettings.builder()
                            .authId(authId)
                            .build();
                    return userSettingsRepository.save(defaults);
                });
    }
}
