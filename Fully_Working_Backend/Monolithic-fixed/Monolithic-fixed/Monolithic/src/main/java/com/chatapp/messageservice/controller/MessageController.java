package com.chatapp.messageservice.controller;

import com.chatapp.messageservice.dto.request.EditMessageRequest;
import com.chatapp.messageservice.dto.request.ForwardMessageRequest;
import com.chatapp.messageservice.dto.request.ReplyMessageRequest;
import com.chatapp.messageservice.dto.request.SendMessageRequest;
import com.chatapp.messageservice.dto.request.UpdateStatusRequest;
import com.chatapp.messageservice.dto.response.ApiResponse;
import com.chatapp.messageservice.dto.response.MessageResponse;
import com.chatapp.messageservice.dto.response.MessageStatusResponse;
import com.chatapp.messageservice.dto.response.PagedResponse;
import com.chatapp.messageservice.service.MessageService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;

    private static final String AUTH_HEADER = "X-Auth-Id";
    private static final int DEFAULT_PAGE_SIZE = 20;
    private static final int MAX_PAGE_SIZE = 100;

    @PostMapping
    public ResponseEntity<ApiResponse<MessageResponse>> sendMessage(
            @Valid @RequestBody SendMessageRequest request,
            @RequestHeader(AUTH_HEADER) Long senderId) {
        MessageResponse response = messageService.sendMessage(request, senderId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Message sent", response));
    }

    @GetMapping("/conversation/{conversationId}")
    public ResponseEntity<ApiResponse<PagedResponse<MessageResponse>>> getConversationHistory(
            @PathVariable Long conversationId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = buildPageable(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        PagedResponse<MessageResponse> response = messageService.getConversationHistory(conversationId, pageable);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<MessageResponse>> getMessage(@PathVariable Long id) {
        MessageResponse response = messageService.getMessageById(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<MessageResponse>> editMessage(
            @PathVariable Long id,
            @Valid @RequestBody EditMessageRequest request,
            @RequestHeader(AUTH_HEADER) Long requesterId) {
        MessageResponse response = messageService.editMessage(id, request, requesterId);
        return ResponseEntity.ok(ApiResponse.success("Message updated", response));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteMessage(
            @PathVariable Long id,
            @RequestHeader(AUTH_HEADER) Long requesterId) {
        messageService.deleteMessage(id, requesterId);
        return ResponseEntity.ok(ApiResponse.success("Message deleted", null));
    }

    @PostMapping("/reply")
    public ResponseEntity<ApiResponse<MessageResponse>> replyToMessage(
            @Valid @RequestBody ReplyMessageRequest request,
            @RequestHeader(AUTH_HEADER) Long senderId) {
        MessageResponse response = messageService.replyToMessage(request, senderId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Reply sent", response));
    }

    @PostMapping("/forward")
    public ResponseEntity<ApiResponse<List<MessageResponse>>> forwardMessage(
            @Valid @RequestBody ForwardMessageRequest request,
            @RequestHeader(AUTH_HEADER) Long senderId) {
        List<MessageResponse> response = messageService.forwardMessage(request, senderId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Message forwarded", response));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<PagedResponse<MessageResponse>>> searchMessages(
            @RequestParam(required = false) Long conversationId,
            @RequestParam(required = false) Long senderId,
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = buildPageable(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        PagedResponse<MessageResponse> response = messageService.searchMessages(conversationId, senderId, keyword, pageable);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Void>> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateStatusRequest request,
            @RequestHeader(AUTH_HEADER) Long recipientId) {
        messageService.markStatus(id, recipientId, request.getStatus());
        return ResponseEntity.ok(ApiResponse.success("Status updated", null));
    }

    @GetMapping("/{id}/status")
    public ResponseEntity<ApiResponse<List<MessageStatusResponse>>> getStatus(@PathVariable Long id) {
        List<MessageStatusResponse> response = messageService.getMessageStatus(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    private Pageable buildPageable(int page, int size, Sort sort) {
        int safeSize = Math.min(Math.max(size, 1), MAX_PAGE_SIZE);
        int safePage = Math.max(page, 0);
        return PageRequest.of(safePage, safeSize, sort);
    }
}
