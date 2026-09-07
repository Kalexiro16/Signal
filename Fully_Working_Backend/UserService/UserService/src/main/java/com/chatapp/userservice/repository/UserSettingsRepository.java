package com.chatapp.userservice.repository;

import com.chatapp.userservice.entity.UserSettings;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserSettingsRepository extends JpaRepository<UserSettings, Long> {

    Optional<UserSettings> findByAuthId(String authId);

    boolean existsByAuthId(String authId);
}
