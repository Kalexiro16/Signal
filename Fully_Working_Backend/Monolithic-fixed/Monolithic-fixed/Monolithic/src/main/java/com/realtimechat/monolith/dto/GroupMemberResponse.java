package com.realtimechat.monolith.dto;

import com.realtimechat.monolith.entity.GroupRole;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GroupMemberResponse {
    
    private Long          id;
    private Long          groupId;
    private Long          userId;
    private GroupRole     role;
    private LocalDateTime joinedAt;

    private String userName;
    private String userEmail;
    private String profilePicture;
    private String userStatus;
}

