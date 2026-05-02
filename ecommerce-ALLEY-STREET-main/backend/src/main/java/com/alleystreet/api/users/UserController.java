package com.alleystreet.api.users;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import java.net.URI;

@RestController
@RequestMapping("/api/users")

public class UserController {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody UserRegisterRequest req) {
        if (userRepository.findByEmail(req.email()).isPresent()) {
            return ResponseEntity.badRequest().body("Email já cadastrado");
        }
        UserEntity user = new UserEntity();
        user.setNome(req.nome());
        user.setEmail(req.email());
        user.setPassword(req.password()); // Em produção, use hash!
        user.setTelefone(req.telefone());
        user.setNascimento(req.nascimento());
        user.setEndereco(req.endereco());
        try {
            userRepository.save(user);
            // Envia email de boas-vindas
            emailService.sendAccountCreatedEmail(user.getEmail(), user.getNome());
        } catch (DataIntegrityViolationException e) {
            return ResponseEntity.badRequest().body("Erro ao cadastrar usuário");
        }
        return ResponseEntity.created(URI.create("/api/users/" + user.getId())).body(user);
    }
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody UserLoginRequest req) {
        var userOpt = userRepository.findByEmail(req.email());
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(401).body("Usuário ou senha inválidos");
        }
        var user = userOpt.get();
        if (!user.getPassword().equals(req.password())) { // Em produção, use hash!
            return ResponseEntity.status(401).body("Usuário ou senha inválidos");
        }
        return ResponseEntity.ok(new UserLoginResponse(user.getId(), user.getNome(), user.getEmail()));
    }
}
