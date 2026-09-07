package com.realtimechat.monolith.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserSummary {
    private Long   id;
    private String authId;
    private String name;
    private String email;
    private String phone;
    private String profilePicture;
    private String status;
}
