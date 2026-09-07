package com.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.entity.ConversationMember;
import com.backend.entity.User;

@Repository
public interface ConversationMemberRepository extends JpaRepository<ConversationMember, Long> {
	
	   List<ConversationMember> findByUser(User user);

	    List<ConversationMember> findByConversationId(Long conversationId);
	    
	    void deleteByConversationId(Long conversationId);

	    Optional<ConversationMember> findByConversationIdAndUserId(
	            Long conversationId,
	            Long userId
	    );

}