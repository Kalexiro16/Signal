package com.backend.dto;

import java.util.List;

import com.backend.enums.ConversationType;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ConversationResponse {

    private Long id;
    private ConversationType type;
    private String name;

    private List<ConversationMemberResponse> members;

}