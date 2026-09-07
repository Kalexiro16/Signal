package com.chatapp.userservice.service;

import com.chatapp.userservice.dto.*;
import com.chatapp.userservice.entity.User;
import com.chatapp.userservice.exception.DuplicateResourceException;
import com.chatapp.userservice.exception.ResourceNotFoundException;
import com.chatapp.userservice.mapper.UserMapper;
import com.chatapp.userservice.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor 
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    @Override
    public UserResponse createUser(CreateUserRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("A user with email '" + request.getEmail() + "' already exists");
        }
        if (userRepository.existsByAuthId(request.getAuthId())) {
            throw new DuplicateResourceException("A profile already exists for this account");
        }

        User user = userMapper.toEntity(request);
        User saved = userRepository.save(user);
        return userMapper.toResponse(saved);
    }

    @Override
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(userMapper::toResponse)
                .toList();
    }

    @Override
    public UserResponse getUserById(Long id) {
        User user = findUserOrThrow(id);
        return userMapper.toResponse(user);
    }

    @Override
    public UserResponse updateUser(Long id, UpdateUserRequest request) {
        User user = findUserOrThrow(id);

        if (!user.getEmail().equals(request.getEmail()) && userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("A user with email '" + request.getEmail() + "' already exists");
        }

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setBio(request.getBio());
        user.setProfilePicture(request.getProfilePicture());

        User saved = userRepository.save(user);
        return userMapper.toResponse(saved);
    }

    @Override
    public void deleteUser(Long id) {
        User user = findUserOrThrow(id);
        userRepository.delete(user);
    }

    @Override
    public UserResponse updateName(String authId, UpdateNameRequest request) {
        User user = findUserByAuthIdOrThrow(authId);
        user.setName(request.getName());
        return userMapper.toResponse(userRepository.save(user));
    }

    @Override
    public UserResponse updateBio(String authId, UpdateBioRequest request) {
        User user = findUserByAuthIdOrThrow(authId);
        user.setBio(request.getBio());
        return userMapper.toResponse(userRepository.save(user));
    }

    @Override
    public UserResponse updatePhone(String authId, UpdatePhoneRequest request) {
        User user = findUserByAuthIdOrThrow(authId);
        user.setPhone(request.getPhone());
        return userMapper.toResponse(userRepository.save(user));
    }

    @Override
    public UserResponse updateProfilePicture(String authId, UpdateProfilePictureRequest request) {
        User user = findUserByAuthIdOrThrow(authId);
        user.setProfilePicture(request.getProfilePicture());
        return userMapper.toResponse(userRepository.save(user));
    }

    private User findUserOrThrow(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
    }

    private User findUserByAuthIdOrThrow(String authId) {
        return userRepository.findByAuthId(authId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found for this account"));
    }

    @Override
    public List<UserResponse> searchUsers(String query) {
        if (query == null || query.trim().isEmpty()) {
            return getAllUsers();
        }
        return userRepository.searchUsers(query.trim())
                .stream()
                .map(userMapper::toResponse)
                .toList();
    }

    @Override
    public UserResponse getUserByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
        return userMapper.toResponse(user);
    }

    @Override
    public UserResponse getUserByPhone(String phone) {
        User user = userRepository.findByPhone(phone)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with phone: " + phone));
        return userMapper.toResponse(user);
    }

    @Override
    public UserResponse updateStatus(String authId, String status) {
        User user = findUserByAuthIdOrThrow(authId);
        user.setStatus(status == null ? "OFFLINE" : status.toUpperCase());
        return userMapper.toResponse(userRepository.save(user));
    }

    @Override
    public UserResponse updateLastSeen(String authId) {
        User user = findUserByAuthIdOrThrow(authId);
        user.setLastSeen(java.time.LocalDateTime.now());
        return userMapper.toResponse(userRepository.save(user));
    }

    @Override
    public List<UserResponse> getOnlineUsers() {
        return userRepository.findByStatus("ONLINE")
                .stream()
                .map(userMapper::toResponse)
                .toList();
    }
}
