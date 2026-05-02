package com.alleystreet.api.users;

public record UserLoginResponse(
    Long id,
    String nome,
    String email
) {}
