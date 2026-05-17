package com.example.demo.service;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.dto.AuthRequest;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;

@Service
public class AuthService {

    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public String register(AuthRequest request) {

        if (request.getEmail() == null || request.getEmail().trim().isEmpty()
                || request.getPassword() == null || request.getPassword().trim().isEmpty()) {
            return "Boş alan olamaz";
        }

        String email = request.getEmail().trim();
        String password = request.getPassword().trim();

        if (!email.contains("@")) {
            return "Geçerli bir email giriniz";
        }

        if (password.length() < 6) {
            return "Şifre en az 6 karakter olmalı";
        }

        if (userRepository.findByEmail(email).isPresent()) {
            return "Email zaten kayıtlı";
        }

        User user = new User();
        user.setEmail(email);
        user.setPassword(password);

        userRepository.save(user);

        return "Kayıt başarılı";
    }

    public String login(AuthRequest request) {

        if (request.getEmail() == null || request.getEmail().trim().isEmpty()
                || request.getPassword() == null || request.getPassword().trim().isEmpty()) {
            return "Boş alan olamaz";
        }

        String email = request.getEmail().trim();
        String password = request.getPassword().trim();

        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty()) {
            return "Kullanıcı bulunamadı";
        }

        User user = userOpt.get();

        if (!user.getPassword().equals(password)) {
            return "Şifre yanlış";
        }

        return "Giriş başarılı";
    }
}