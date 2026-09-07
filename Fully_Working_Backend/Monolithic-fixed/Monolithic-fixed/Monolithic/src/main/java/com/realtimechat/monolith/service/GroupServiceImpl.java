package com.realtimechat.monolith.service;

import com.realtimechat.monolith.client.UserServiceClient;
import com.realtimechat.monolith.dto.*;
import com.realtimechat.monolith.entity.Group;
import com.realtimechat.monolith.entity.GroupMember;
import com.realtimechat.monolith.entity.GroupRole;
import com.realtimechat.monolith.exception.BadRequestException;
import com.realtimechat.monolith.exception.ResourceNotFoundException;
import com.realtimechat.monolith.repository.GroupMemberRepository;
import com.realtimechat.monolith.repository.GroupRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class GroupServiceImpl implements GroupService {

    private final GroupRepository groupRepository;
    private final GroupMemberRepository groupMemberRepository;
    
    private final UserServiceClient userServiceClient;

    @Override
    @Transactional
    public GroupResponse createGroup(CreateGroupRequest request) {
        
        if (!userServiceClient.userExists(request.getAdminUserId())) {
            throw new BadRequestException(
                "User with id " + request.getAdminUserId() + " does not exist in UserService. " +
                "Make sure the user has a profile before creating a group.");
        }

        Group group = Group.builder()
                .name(request.getName())
                .description(request.getDescription())
                .createdById(request.getAdminUserId())
                .build();

        Group savedGroup = groupRepository.save(group);

        GroupMember adminMember = GroupMember.builder()
                .groupId(savedGroup.getId())
                .userId(request.getAdminUserId())
                .role(GroupRole.ADMIN)
                .build();

        groupMemberRepository.save(adminMember);

        log.info("Group '{}' (id={}) created by userId={}", 
                savedGroup.getName(), savedGroup.getId(), request.getAdminUserId());

        return mapToGroupResponse(savedGroup);
    }

    @Override
    @Transactional(readOnly = true)
    public List<GroupResponse> getAllGroups() {
        return groupRepository.findAll().stream()
                .map(this::mapToGroupResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public GroupResponse getGroupById(Long id) {
        Group group = groupRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Group not found with id: " + id));
        return mapToGroupResponse(group);
    }

    @Override
    @Transactional
    public GroupResponse updateGroup(Long id, UpdateGroupRequest request) {
        Group group = groupRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Group not found with id: " + id));

        group.setName(request.getName());
        group.setDescription(request.getDescription());

        Group savedGroup = groupRepository.save(group);
        return mapToGroupResponse(savedGroup);
    }

    @Override
    @Transactional
    public void deleteGroup(Long id) {
        Group group = groupRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Group not found with id: " + id));

        List<GroupMember> members = groupMemberRepository.findByGroupId(id);
        groupMemberRepository.deleteAll(members);

        groupRepository.delete(group);
        log.info("Group id={} and {} members deleted", id, members.size());
    }

    @Override
    @Transactional
    public GroupMemberResponse addMember(Long groupId, AddMemberRequest request) {
        if (!groupRepository.existsById(groupId)) {
            throw new ResourceNotFoundException("Group not found with id: " + groupId);
        }

        if (!userServiceClient.userExists(request.getUserId())) {
            throw new BadRequestException(
                "User with id " + request.getUserId() + " does not exist in UserService. " +
                "The user must have a profile before being added to a group.");
        }

        if (groupMemberRepository.existsByGroupIdAndUserId(groupId, request.getUserId())) {
            throw new BadRequestException(
                "User " + request.getUserId() + " is already a member of this group");
        }

        GroupMember newMember = GroupMember.builder()
                .groupId(groupId)
                .userId(request.getUserId())
                .role(request.getRole() != null ? request.getRole() : GroupRole.MEMBER)
                .build();

        GroupMember savedMember = groupMemberRepository.save(newMember);
        log.info("userId={} added to groupId={} as {}", request.getUserId(), groupId, savedMember.getRole());
        return mapToMemberResponse(savedMember);
    }

    @Override
    @Transactional(readOnly = true)
    public List<GroupMemberResponse> getGroupMembers(Long groupId) {
        if (!groupRepository.existsById(groupId)) {
            throw new ResourceNotFoundException("Group not found with id: " + groupId);
        }
        return groupMemberRepository.findByGroupId(groupId).stream()
                .map(this::mapToMemberResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void removeMember(Long groupId, Long userId) {
        if (!groupRepository.existsById(groupId)) {
            throw new ResourceNotFoundException("Group not found with id: " + groupId);
        }

        GroupMember member = groupMemberRepository.findByGroupIdAndUserId(groupId, userId)
                .orElseThrow(() -> new ResourceNotFoundException(
                    "Member not found with userId: " + userId + " in groupId: " + groupId));

        groupMemberRepository.delete(member);
        log.info("userId={} removed from groupId={}", userId, groupId);
    }

    @Override
    @Transactional
    public GroupMemberResponse updateMemberRole(Long groupId, Long userId, UpdateMemberRoleRequest request) {
        if (!groupRepository.existsById(groupId)) {
            throw new ResourceNotFoundException("Group not found with id: " + groupId);
        }

        GroupMember member = groupMemberRepository.findByGroupIdAndUserId(groupId, userId)
                .orElseThrow(() -> new ResourceNotFoundException(
                    "Member not found with userId: " + userId + " in groupId: " + groupId));

        member.setRole(request.getRole());
        GroupMember savedMember = groupMemberRepository.save(member);
        return mapToMemberResponse(savedMember);
    }

    private GroupResponse mapToGroupResponse(Group group) {
        List<GroupMemberResponse> memberResponses = groupMemberRepository.findByGroupId(group.getId()).stream()
                .map(this::mapToMemberResponse)
                .collect(Collectors.toList());

        return GroupResponse.builder()
                .id(group.getId())
                .name(group.getName())
                .description(group.getDescription())
                .createdById(group.getCreatedById())
                .createdAt(group.getCreatedAt())
                .updatedAt(group.getUpdatedAt())
                .members(memberResponses)
                .build();
    }

    private GroupMemberResponse mapToMemberResponse(GroupMember member) {
        GroupMemberResponse.GroupMemberResponseBuilder builder = GroupMemberResponse.builder()
                .id(member.getId())
                .groupId(member.getGroupId())
                .userId(member.getUserId())
                .role(member.getRole())
                .joinedAt(member.getJoinedAt());

        userServiceClient.getUserById(member.getUserId()).ifPresent(user -> {
            builder.userName(user.getName());
            builder.userEmail(user.getEmail());
            builder.profilePicture(user.getProfilePicture());
            builder.userStatus(user.getStatus());
            log.debug("Enriched member userId={} with name='{}' from UserService",
                    member.getUserId(), user.getName());
        });

        return builder.build();
    }
}
