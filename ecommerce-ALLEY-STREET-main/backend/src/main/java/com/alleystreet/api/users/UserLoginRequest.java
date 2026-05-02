package com.alleystreet.api.users;

public record UserLoginRequest(
    String email,
    String password
) {}
