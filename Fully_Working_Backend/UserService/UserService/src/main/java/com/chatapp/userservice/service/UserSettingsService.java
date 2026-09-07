package com.chatapp.userservice.service;

import com.chatapp.userservice.dto.*;

public interface UserSettingsService {

    UserSettingsResponse getSettings(String authId);

    UserSettingsResponse updateSettings(String authId, UpdateSettingsRequest request);

    UserSettingsResponse updatePrivacy(String authId, UpdatePrivacyRequest request);

    UserSettingsResponse updateReadReceipts(String authId, UpdateReadReceiptsRequest request);

    UserSettingsResponse updateTheme(String authId, UpdateThemeRequest request);
}
