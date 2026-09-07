package com.chatapp.messageservice.repository;

import com.chatapp.messageservice.entity.Message;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface MessageRepository extends JpaRepository<Message, Long> {

    Page<Message> findByConversationIdAndDeletedFalseOrderByCreatedAtDesc(Long conversationId, Pageable pageable);

    Optional<Message> findByIdAndDeletedFalse(Long id);

    List<Message> findByParentMessageIdAndDeletedFalseOrderByCreatedAtAsc(Long parentMessageId);

    @Query("""
            SELECT m FROM Message m
            WHERE m.deleted = false
            AND (:conversationId IS NULL OR m.conversationId = :conversationId)
            AND (:senderId IS NULL OR m.senderId = :senderId)
            AND LOWER(m.content) LIKE LOWER(CONCAT('%', :keyword, '%'))
            ORDER BY m.createdAt DESC
            """)
    Page<Message> searchMessages(
            @Param("conversationId") Long conversationId,
            @Param("senderId") Long senderId,
            @Param("keyword") String keyword,
            Pageable pageable);

    long countByConversationIdAndDeletedFalse(Long conversationId);
}
