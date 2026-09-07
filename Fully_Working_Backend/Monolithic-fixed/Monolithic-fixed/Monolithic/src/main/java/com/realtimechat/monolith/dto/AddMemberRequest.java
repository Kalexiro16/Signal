package com.realtimechat.monolith.dto;

import com.realtimechat.monolith.entity.GroupRole;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AddMemberRequest {

    @NotNull(message = "User ID is required")
    private Long userId;

    @Builder.Default
    private GroupRole role = GroupRole.MEMBER;
}
