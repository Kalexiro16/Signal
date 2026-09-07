package com.chatapp.userservice.exception;

public class AlreadyBlockedException extends RuntimeException {

    public AlreadyBlockedException(String message) {
        super(message);
    }
}
