package com.chatapp.userservice.dto;

import lombok.Data;

@Data
public class BlockUserRequest {

    private Integer userId;
    private Integer blockedUserId;
}
