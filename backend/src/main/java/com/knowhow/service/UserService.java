package com.knowhow.service;

import com.knowhow.dto.LoginRequest;
import com.knowhow.dto.SignupRequest;
import com.knowhow.model.User;
import com.knowhow.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User signup(SignupRequest req) {
        if (userRepository.existsByEmail(req.getEmail())) {
            throw new IllegalArgumentException("Email already registered");
        }
        User user = new User();
        user.setName(req.getName());
        user.setEmail(req.getEmail());
        // NOTE: In production, hash the password with BCrypt before saving
        user.setPassword(req.getPassword());
        return userRepository.save(user);
    }

    public User login(LoginRequest req) {
        User user = userRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Account does not exist"));
        if (!user.getPassword().equals(req.getPassword())) {
            throw new IllegalArgumentException("Incorrect password");
        }
        return user;
    }
}
