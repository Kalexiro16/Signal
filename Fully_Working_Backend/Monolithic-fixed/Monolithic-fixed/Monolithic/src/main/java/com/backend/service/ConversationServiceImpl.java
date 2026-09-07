package com.backend.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.backend.dto.ConversationMemberResponse;
import com.backend.dto.ConversationResponse;
import com.backend.dto.CreateGroupConversationRequest;
import com.backend.dto.CreatePrivateConversationRequest;
import com.backend.entity.Conversation;
import com.backend.entity.ConversationMember;
import com.backend.entity.User;
import com.backend.enums.ConversationType;
import com.backend.repository.ConversationMemberRepository;
import com.backend.repository.ConversationRepository;
import com.backend.repository.UserRepository;
import com.backend.service.ConversationService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class ConversationServiceImpl implements ConversationService {

    private final UserRepository userRepository;
    private final ConversationRepository conversationRepository;
    private final ConversationMemberRepository conversationMemberRepository;

    @Override
    public Conversation createPrivateConversation(CreatePrivateConversationRequest request) {

        User user1 = userRepository.findById(request.getUser1Id())
                .orElseThrow(() -> new RuntimeException("User 1 not found"));

        User user2 = userRepository.findById(request.getUser2Id())
                .orElseThrow(() -> new RuntimeException("User 2 not found"));

        List<ConversationMember> user1Memberships =
                conversationMemberRepository.findByUser(user1);

        for (ConversationMember member : user1Memberships) {

            Conversation conversation = member.getConversation();

            if (conversation.getType() != ConversationType.PRIVATE) {
                continue;
            }

            List<ConversationMember> members =
                    conversationMemberRepository.findByConversationId(conversation.getId());

            boolean hasUser1 = false;
            boolean hasUser2 = false;

            for (ConversationMember m : members) {

                if (m.getUser().getId().equals(user1.getId())) {
                    hasUser1 = true;
                }

                if (m.getUser().getId().equals(user2.getId())) {
                    hasUser2 = true;
                }
            }

            if (hasUser1 && hasUser2) {
                return conversation;
            }
        }

        Conversation conversation = new Conversation();
        conversation.setType(ConversationType.PRIVATE);
        conversation.setName(null);

        conversation = conversationRepository.save(conversation);

        ConversationMember member1 = new ConversationMember();
        member1.setConversation(conversation);
        member1.setUser(user1);

        conversationMemberRepository.save(member1);

        ConversationMember member2 = new ConversationMember();
        member2.setConversation(conversation);
        member2.setUser(user2);

        conversationMemberRepository.save(member2);

        return conversation;
    }
    
    @Override
    public Conversation createGroupConversation(CreateGroupConversationRequest request) {

        Conversation conversation = new Conversation();
        conversation.setType(ConversationType.GROUP);
        conversation.setName(request.getGroupName());

        conversation = conversationRepository.save(conversation);

        for (Long memberId : request.getMemberIds()) {

            User user = userRepository.findById(memberId)
                    .orElseThrow(() -> new RuntimeException("User not found with id : " + memberId));

            ConversationMember member = new ConversationMember();
            member.setConversation(conversation);
            member.setUser(user);

            conversationMemberRepository.save(member);
        }

        return conversation;
    }
    
    @Override
    public List<Conversation> getUserConversations(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        List<ConversationMember> members = conversationMemberRepository.findByUser(user);

        List<Conversation> conversations = new ArrayList<>();

        for (ConversationMember member : members) {
            conversations.add(member.getConversation());
        }

        return conversations;
    }
    
    @Override
    public ConversationResponse getConversationById(Long conversationId) {

        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new RuntimeException("Conversation not found"));

        List<ConversationMember> members =
                conversationMemberRepository.findByConversationId(conversationId);

        List<ConversationMemberResponse> memberResponses = new ArrayList<>();

        for (ConversationMember member : members) {

            ConversationMemberResponse response =
                    new ConversationMemberResponse();

            response.setId(member.getUser().getId());
            response.setUsername(member.getUser().getUsername());

            memberResponses.add(response);
        }

        ConversationResponse response = new ConversationResponse();

        response.setId(conversation.getId());
        response.setType(conversation.getType());
        response.setName(conversation.getName());
        response.setMembers(memberResponses);

        return response;
    }
    
    @Override
    public void deleteConversation(Long conversationId) {

        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new RuntimeException("Conversation not found"));

        conversationMemberRepository.deleteByConversationId(conversationId);

        conversationRepository.delete(conversation);
    }

    @Override
    @Transactional
    public void archiveConversation(Long conversationId, Long userId) {

        ConversationMember member = conversationMemberRepository
                .findByConversationIdAndUserId(conversationId, userId)
                .orElseThrow(() -> new RuntimeException("Conversation member not found"));

        member.setArchived(true);

        conversationMemberRepository.save(member);
    }
    
    @Override
    @Transactional
    public void pinConversation(Long conversationId, Long userId) {

        ConversationMember member = conversationMemberRepository
                .findByConversationIdAndUserId(conversationId, userId)
                .orElseThrow(() -> new RuntimeException("Conversation member not found"));

        member.setPinned(true);

        conversationMemberRepository.save(member);
    }
    
    @Override
    @Transactional
    public void muteConversation(Long conversationId, Long userId) {

        ConversationMember member = conversationMemberRepository
                .findByConversationIdAndUserId(conversationId, userId)
                .orElseThrow(() -> new RuntimeException("Conversation member not found"));

        member.setMuted(true);

        conversationMemberRepository.save(member);
    }
    
}