package com.chatapp.messageservice.repository;

import com.chatapp.messageservice.entity.DeliveryStatus;
import com.chatapp.messageservice.entity.MessageStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MessageStatusRepository extends JpaRepository<MessageStatus, Long> {

    List<MessageStatus> findByMessageId(Long messageId);

    Optional<MessageStatus> findByMessageIdAndRecipientId(Long messageId, Long recipientId);

    List<MessageStatus> findByRecipientIdAndStatus(Long recipientId, DeliveryStatus status);

    void deleteByMessageId(Long messageId);
}
