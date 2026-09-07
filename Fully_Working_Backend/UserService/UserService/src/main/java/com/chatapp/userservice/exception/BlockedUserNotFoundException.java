package com.chatapp.userservice.exception;

public class BlockedUserNotFoundException extends RuntimeException {

    public BlockedUserNotFoundException(String message) {
        super(message);
    }
}
