package com.realtimechat.monolith.service;

import com.realtimechat.monolith.dto.*;

import java.util.List;

public interface GroupService {

    GroupResponse createGroup(CreateGroupRequest request);

    List<GroupResponse> getAllGroups();

    GroupResponse getGroupById(Long id);

    GroupResponse updateGroup(Long id, UpdateGroupRequest request);

    void deleteGroup(Long id);

    GroupMemberResponse addMember(Long groupId, AddMemberRequest request);

    List<GroupMemberResponse> getGroupMembers(Long groupId);

    void removeMember(Long groupId, Long userId);

    GroupMemberResponse updateMemberRole(Long groupId, Long userId, UpdateMemberRoleRequest request);
}
