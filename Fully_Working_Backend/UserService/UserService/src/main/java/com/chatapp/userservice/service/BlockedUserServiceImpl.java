package com.chatapp.userservice.service;

import com.chatapp.userservice.entity.BlockedUser;
import com.chatapp.userservice.exception.AlreadyBlockedException;
import com.chatapp.userservice.exception.BlockedUserNotFoundException;
import com.chatapp.userservice.exception.SelfBlockException;
import com.chatapp.userservice.repository.BlockedUserRepository;
import com.chatapp.userservice.service.BlockedUserService;

import jakarta.transaction.Transactional;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BlockedUserServiceImpl implements BlockedUserService {

    private final BlockedUserRepository blockedUserRepository;

    public BlockedUserServiceImpl(BlockedUserRepository blockedUserRepository) {
        this.blockedUserRepository = blockedUserRepository;
    }

    @Override
    public BlockedUser blockUser(Integer userId, Integer blockedUserId) {
    	
    	   if (userId.equals(blockedUserId)) {
    	        throw new SelfBlockException("You cannot block yourself.");
    	    }

    	    if (blockedUserRepository.existsByUserIdAndBlockedUserId(userId, blockedUserId)) {
    	        throw new AlreadyBlockedException("User is already blocked.");
    	    }

        BlockedUser blockedUser = new BlockedUser();

        blockedUser.setUserId(userId);
        blockedUser.setBlockedUserId(blockedUserId);

        return blockedUserRepository.save(blockedUser);
    }

    @Override
    @Transactional
    public void unblockUser(Integer userId, Integer blockedUserId) {
    	
    	  if (!blockedUserRepository.existsByUserIdAndBlockedUserId(userId, blockedUserId)) {
    	        throw new BlockedUserNotFoundException("Blocked user not found.");
    	    }
        blockedUserRepository.deleteByUserIdAndBlockedUserId(userId, blockedUserId);
    }

    @Override
    public List<BlockedUser> getBlockedUsers(Integer userId) {
        return blockedUserRepository.findByUserId(userId);
    }

    @Override
    public boolean isBlocked(Integer userId, Integer blockedUserId) {
        return blockedUserRepository.existsByUserIdAndBlockedUserId(userId, blockedUserId);
    }
}
