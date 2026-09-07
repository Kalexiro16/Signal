package com.chatapp.messageservice.exception;

public class InvalidMessageOperationException extends RuntimeException {
    public InvalidMessageOperationException(String message) {
        super(message);
    }
}
