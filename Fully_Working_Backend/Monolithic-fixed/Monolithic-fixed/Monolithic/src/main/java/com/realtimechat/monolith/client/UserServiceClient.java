package com.realtimechat.monolith.client;

import com.realtimechat.monolith.dto.UserSummary;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.util.Optional;

@Slf4j
@Component
public class UserServiceClient {

    private final RestTemplate restTemplate;
    private final String userServiceBaseUrl;

    public UserServiceClient(RestTemplate restTemplate,
                             @Value("${user-service.base-url}") String userServiceBaseUrl) {
        this.restTemplate = restTemplate;
        this.userServiceBaseUrl = userServiceBaseUrl;
    }

    public Optional<UserSummary> getUserById(Long userId) {
        try {
            String url = userServiceBaseUrl + "/users/" + userId;
            log.debug("Fetching user profile from UserService: {}", url);
            ResponseEntity<UserSummary> response =
                    restTemplate.getForEntity(url, UserSummary.class);
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                log.debug("UserService returned profile for userId={}", userId);
                return Optional.of(response.getBody());
            }
        } catch (HttpClientErrorException.NotFound ex) {
            log.warn("UserService returned 404 for userId={}", userId);
        } catch (RestClientException ex) {
            log.warn("UserService call failed for userId={}: {}", userId, ex.getMessage());
        }
        return Optional.empty();
    }

    public boolean userExists(Long userId) {
        try {
            String url = userServiceBaseUrl + "/users/" + userId;
            log.debug("Checking user existence in UserService: {}", url);
            restTemplate.getForEntity(url, Void.class);
            return true;
        } catch (HttpClientErrorException.NotFound ex) {
            log.warn("UserService: user with id={} does not exist", userId);
            return false;
        } catch (RestClientException ex) {
            log.warn("UserService existence check failed for userId={}, failing open: {}",
                    userId, ex.getMessage());
            return true;
        }
    }
}
