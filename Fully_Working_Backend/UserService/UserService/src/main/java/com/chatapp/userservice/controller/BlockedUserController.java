package com.chatapp.userservice.controller;

import com.chatapp.userservice.dto.BlockUserRequest;
import com.chatapp.userservice.dto.BlockedUserResponse;
import com.chatapp.userservice.entity.BlockedUser;
import com.chatapp.userservice.service.BlockedUserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
public class BlockedUserController {

    private final BlockedUserService blockedUserService;

    public BlockedUserController(BlockedUserService blockedUserService) {
        this.blockedUserService = blockedUserService;
    }

    @PostMapping("/block")
    public BlockedUserResponse blockUser(
            @RequestBody BlockUserRequest request) {

        BlockedUser blockedUser = blockedUserService.blockUser(
                request.getUserId(),
                request.getBlockedUserId());

        return new BlockedUserResponse(
                blockedUser.getId(),
                blockedUser.getUserId(),
                blockedUser.getBlockedUserId());
    }
    @DeleteMapping("/unblock")
    public void unblockUser(@RequestParam Integer userId,
                            @RequestParam Integer blockedUserId) {
        blockedUserService.unblockUser(userId, blockedUserId);
    }

    @GetMapping("/blocked")
    public List<BlockedUser> getBlockedUsers(@RequestParam Integer userId) {
        return blockedUserService.getBlockedUsers(userId);
    }

    @GetMapping("/is-blocked")
    public boolean isBlocked(@RequestParam Integer userId,
                             @RequestParam Integer blockedUserId) {
        return blockedUserService.isBlocked(userId, blockedUserId);
    }
}
