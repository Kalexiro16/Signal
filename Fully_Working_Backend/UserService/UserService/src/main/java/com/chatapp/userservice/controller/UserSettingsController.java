package com.chatapp.userservice.controller;

import com.chatapp.userservice.dto.*;
import com.chatapp.userservice.service.UserSettingsService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserSettingsController {

    private final UserSettingsService userSettingsService;

    @GetMapping("/settings")
    public ResponseEntity<UserSettingsResponse> getSettings(@RequestHeader("X-Auth-Id") String authId) {
        return ResponseEntity.ok(userSettingsService.getSettings(authId));
    }

    @PutMapping("/settings")
    public ResponseEntity<UserSettingsResponse> updateSettings(@RequestHeader("X-Auth-Id") String authId,
                                                                @Valid @RequestBody UpdateSettingsRequest request) {
        return ResponseEntity.ok(userSettingsService.updateSettings(authId, request));
    }

    @PutMapping("/privacy")
    public ResponseEntity<UserSettingsResponse> updatePrivacy(@RequestHeader("X-Auth-Id") String authId,
                                                               @Valid @RequestBody UpdatePrivacyRequest request) {
        return ResponseEntity.ok(userSettingsService.updatePrivacy(authId, request));
    }

    @PutMapping("/read-receipts")
    public ResponseEntity<UserSettingsResponse> updateReadReceipts(@RequestHeader("X-Auth-Id") String authId,
                                                                    @Valid @RequestBody UpdateReadReceiptsRequest request) {
        return ResponseEntity.ok(userSettingsService.updateReadReceipts(authId, request));
    }

    @PutMapping("/theme")
    public ResponseEntity<UserSettingsResponse> updateTheme(@RequestHeader("X-Auth-Id") String authId,
                                                             @Valid @RequestBody UpdateThemeRequest request) {
        return ResponseEntity.ok(userSettingsService.updateTheme(authId, request));
    }
}
