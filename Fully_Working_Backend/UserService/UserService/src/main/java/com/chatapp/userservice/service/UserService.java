package com.chatapp.userservice.service;

import com.chatapp.userservice.dto.*;

import java.util.List;

public interface UserService {

    UserResponse createUser(CreateUserRequest request);

    List<UserResponse> getAllUsers();

    UserResponse getUserById(Long id);

    UserResponse updateUser(Long id, UpdateUserRequest request);

    void deleteUser(Long id);

    UserResponse updateName(String authId, UpdateNameRequest request);

    UserResponse updateBio(String authId, UpdateBioRequest request);

    UserResponse updatePhone(String authId, UpdatePhoneRequest request);

    UserResponse updateProfilePicture(String authId, UpdateProfilePictureRequest request);

    List<UserResponse> searchUsers(String query);

    UserResponse getUserByEmail(String email);

    UserResponse getUserByPhone(String phone);

    UserResponse updateStatus(String authId, String status);

    UserResponse updateLastSeen(String authId);

    List<UserResponse> getOnlineUsers();
}
