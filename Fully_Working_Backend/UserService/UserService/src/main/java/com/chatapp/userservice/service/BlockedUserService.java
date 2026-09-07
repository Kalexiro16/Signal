package com.chatapp.userservice.service;

import com.chatapp.userservice.entity.BlockedUser;

import java.util.List;

public interface BlockedUserService {

    BlockedUser blockUser(Integer userId, Integer blockedUserId);

    void unblockUser(Integer userId, Integer blockedUserId);

    List<BlockedUser> getBlockedUsers(Integer userId);

    boolean isBlocked(Integer userId, Integer blockedUserId);
}
