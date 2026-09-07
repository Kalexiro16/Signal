package com.chatapp.userservice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class BlockedUserResponse {

    private Integer id;
    private Integer userId;
    private Integer blockedUserId;
}
