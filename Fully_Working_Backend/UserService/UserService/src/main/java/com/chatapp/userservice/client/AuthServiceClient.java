package com.chatapp.userservice.client;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

@Slf4j
@Component
public class AuthServiceClient {

    private final RestTemplate restTemplate;
    private final String authServiceBaseUrl;
    private final boolean validationEnabled;

    public AuthServiceClient(RestTemplate restTemplate,
                              @Value("${auth-service.base-url}") String authServiceBaseUrl,
                              @Value("${auth-service.validation-enabled}") boolean validationEnabled) {
        this.restTemplate = restTemplate;
        this.authServiceBaseUrl = authServiceBaseUrl;
        this.validationEnabled = validationEnabled;
    }

    public boolean isValidAuthId(String authId) {
        if (!validationEnabled) {
            return true;
        }
        try {
            String url = authServiceBaseUrl + "/validate/" + authId;
            restTemplate.getForEntity(url, Void.class);
            return true;
        } catch (RestClientException ex) {
            log.warn("Auth Service validation call failed for authId={}, failing open: {}", authId, ex.getMessage());
            return true;
        }
    }
}
