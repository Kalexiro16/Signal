package com.chatapp.userservice.exception;

public class SelfBlockException extends RuntimeException {

    public SelfBlockException(String message) {
        super(message);
    }
}
