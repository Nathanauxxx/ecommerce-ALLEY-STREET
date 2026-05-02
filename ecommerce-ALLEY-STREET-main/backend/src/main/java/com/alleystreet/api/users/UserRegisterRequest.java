package com.alleystreet.api.users;

import java.time.LocalDate;

public record UserRegisterRequest(
    String nome,
    String email,
    String password,
    String telefone,
    LocalDate nascimento,
    String endereco
) {}
