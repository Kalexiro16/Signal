package com.chatapp.userservice.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "user_settings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserSettings {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "auth_id", nullable = false, unique = true, length = 100)
    private String authId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private Theme theme = Theme.SYSTEM;

    @Column(nullable = false, length = 10)
    @Builder.Default
    private String language = "en";

    @Column(name = "notifications_enabled", nullable = false)
    @Builder.Default
    private boolean notificationsEnabled = true;

    @Column(name = "read_receipts_enabled", nullable = false)
    @Builder.Default
    private boolean readReceiptsEnabled = true;

    @Enumerated(EnumType.STRING)
    @Column(name = "last_seen_visibility", nullable = false, length = 20)
    @Builder.Default
    private Visibility lastSeenVisibility = Visibility.EVERYONE;

    @Enumerated(EnumType.STRING)
    @Column(name = "profile_photo_visibility", nullable = false, length = 20)
    @Builder.Default
    private Visibility profilePhotoVisibility = Visibility.EVERYONE;

    @Enumerated(EnumType.STRING)
    @Column(name = "online_status_visibility", nullable = false, length = 20)
    @Builder.Default
    private Visibility onlineStatusVisibility = Visibility.EVERYONE;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
