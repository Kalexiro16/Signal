package com.chatapp.userservice.mapper;

import com.chatapp.userservice.dto.CreateUserRequest;
import com.chatapp.userservice.dto.UserResponse;
import com.chatapp.userservice.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    public User toEntity(CreateUserRequest request) {
        return User.builder()
                .authId(request.getAuthId())
                .name(request.getName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .bio(request.getBio())
                .profilePicture(request.getProfilePicture())
                .build();
    }

    public UserResponse toResponse(User user) {
        if (user == null) {
            return null;
        }
        return UserResponse.builder()
                .id(user.getId())
                .authId(user.getAuthId())
                .name(user.getName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .bio(user.getBio())
                .profilePicture(user.getProfilePicture())
                .status(user.getStatus())
                .lastSeen(user.getLastSeen())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .build();
    }
}
