package com.chatapp.messageservice.exception;

public class UnauthorizedMessageActionException extends RuntimeException {
    public UnauthorizedMessageActionException(String message) {
        super(message);
    }
}
