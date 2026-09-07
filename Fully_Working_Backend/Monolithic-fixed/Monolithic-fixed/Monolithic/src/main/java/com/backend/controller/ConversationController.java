package com.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.backend.dto.ConversationResponse;
import com.backend.dto.CreateGroupConversationRequest;
import com.backend.dto.CreatePrivateConversationRequest;
import com.backend.entity.Conversation;
import com.backend.service.ConversationService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/conversations")
@RequiredArgsConstructor
public class ConversationController {

    private final ConversationService conversationService;

    @PostMapping("/private")
    public Conversation createPrivateConversation(
            @RequestBody CreatePrivateConversationRequest request) {

        return conversationService.createPrivateConversation(request);
    }
    
    @PostMapping("/group")
    public Conversation createGroupConversation(
            @RequestBody CreateGroupConversationRequest request) {

        return conversationService.createGroupConversation(request);
    }
    
    @GetMapping("/users/{userId}")
    public List<Conversation> getUserConversations(@PathVariable Long userId) {

        return conversationService.getUserConversations(userId);
    }

    @GetMapping("/{conversationId}")
    public ConversationResponse getConversationById(
            @PathVariable Long conversationId) {

        return conversationService.getConversationById(conversationId);
    }
    
    @DeleteMapping("/{conversationId}")
    public String deleteConversation(@PathVariable Long conversationId) {

        conversationService.deleteConversation(conversationId);

        return "Conversation deleted successfully";
    }
    
    @PutMapping("/{conversationId}/archive")
    public String archiveConversation(
            @PathVariable Long conversationId,
            @RequestParam Long userId) {

        conversationService.archiveConversation(conversationId, userId);

        return "Conversation archived successfully";
    }
    
    @PutMapping("/{conversationId}/pin")
    public String pinConversation(
            @PathVariable Long conversationId,
            @RequestParam Long userId) {

        conversationService.pinConversation(conversationId, userId);

        return "Conversation pinned successfully";
    }
    
    @PutMapping("/{conversationId}/mute")
    public String muteConversation(
            @PathVariable Long conversationId,
            @RequestParam Long userId) {

        conversationService.muteConversation(conversationId, userId);

        return "Conversation muted successfully";
    }
}