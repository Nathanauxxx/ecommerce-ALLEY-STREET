package com.alleystreet.api.users;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    @Autowired
    private JavaMailSender mailSender;

    public void sendAccountCreatedEmail(String to, String nome) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("Conta criada com sucesso");
        message.setText("Olá, " + nome + "!\n\nSua conta foi cadastrada com sucesso na Alley Street.\n\nBem-vindo(a)!");
        mailSender.send(message);
    }
}
