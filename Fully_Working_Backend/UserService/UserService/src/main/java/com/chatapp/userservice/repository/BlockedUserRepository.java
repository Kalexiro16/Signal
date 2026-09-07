package com.chatapp.userservice.repository;

import com.chatapp.userservice.entity.BlockedUser;

import jakarta.transaction.Transactional;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BlockedUserRepository extends JpaRepository<BlockedUser, Integer> {
	List<BlockedUser> findByUserId(Integer userId);

    boolean existsByUserIdAndBlockedUserId(Integer userId, Integer blockedUserId);
    @Transactional
    void deleteByUserIdAndBlockedUserId(Integer userId, Integer blockedUserId);

}
