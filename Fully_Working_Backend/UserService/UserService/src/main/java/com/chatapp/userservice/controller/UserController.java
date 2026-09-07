package com.chatapp.userservice.controller;

import com.chatapp.userservice.dto.*;
import com.chatapp.userservice.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping
    public ResponseEntity<UserResponse> createUser(@Valid @RequestBody CreateUserRequest request) {
        UserResponse created = userService.createUser(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping
    public ResponseEntity<List<UserResponse>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<UserResponse> updateUser(@PathVariable Long id, @Valid @RequestBody UpdateUserRequest request) {
        return ResponseEntity.ok(userService.updateUser(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/name")
    public ResponseEntity<UserResponse> updateName(@RequestHeader("X-Auth-Id") String authId,
                                                    @Valid @RequestBody UpdateNameRequest request) {
        return ResponseEntity.ok(userService.updateName(authId, request));
    }

    @PutMapping("/bio")
    public ResponseEntity<UserResponse> updateBio(@RequestHeader("X-Auth-Id") String authId,
                                                   @Valid @RequestBody UpdateBioRequest request) {
        return ResponseEntity.ok(userService.updateBio(authId, request));
    }

    @PutMapping("/phone")
    public ResponseEntity<UserResponse> updatePhone(@RequestHeader("X-Auth-Id") String authId,
                                                     @Valid @RequestBody UpdatePhoneRequest request) {
        return ResponseEntity.ok(userService.updatePhone(authId, request));
    }

    @PutMapping("/profile-picture")
    public ResponseEntity<UserResponse> updateProfilePicture(@RequestHeader("X-Auth-Id") String authId,
                                                              @Valid @RequestBody UpdateProfilePictureRequest request) {
        return ResponseEntity.ok(userService.updateProfilePicture(authId, request));
    }

    @GetMapping("/search")
    public ResponseEntity<List<UserResponse>> searchUsers(@RequestParam(value = "query", required = false) String query) {
        return ResponseEntity.ok(userService.searchUsers(query));
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<UserResponse> getUserByEmail(@PathVariable String email) {
        return ResponseEntity.ok(userService.getUserByEmail(email));
    }

    @GetMapping("/phone/{phone}")
    public ResponseEntity<UserResponse> getUserByPhone(@PathVariable String phone) {
        return ResponseEntity.ok(userService.getUserByPhone(phone));
    }

    @PutMapping("/status")
    public ResponseEntity<UserResponse> updateStatus(@RequestHeader("X-Auth-Id") String authId,
                                                     @RequestParam("status") String status) {
        return ResponseEntity.ok(userService.updateStatus(authId, status));
    }

    @PutMapping("/last-seen")
    public ResponseEntity<UserResponse> updateLastSeen(@RequestHeader("X-Auth-Id") String authId) {
        return ResponseEntity.ok(userService.updateLastSeen(authId));
    }

    @GetMapping("/online")
    public ResponseEntity<List<UserResponse>> getOnlineUsers() {
        return ResponseEntity.ok(userService.getOnlineUsers());
    }
}
