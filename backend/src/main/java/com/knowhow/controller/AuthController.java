package com.knowhow.controller;

import com.knowhow.dto.ApiResponse;
import com.knowhow.dto.LoginRequest;
import com.knowhow.dto.SignupRequest;
import com.knowhow.model.User;
import com.knowhow.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/signup")
    public ResponseEntity<ApiResponse<Map<String, Object>>> signup(@Valid @RequestBody SignupRequest req) {
        try {
            User user = userService.signup(req);
            return ResponseEntity.ok(ApiResponse.ok("Signup successful",
                    Map.of("id", user.getId(), "name", user.getName(), "email", user.getEmail())));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<Map<String, Object>>> login(@Valid @RequestBody LoginRequest req) {
        try {
            User user = userService.login(req);
            return ResponseEntity.ok(ApiResponse.ok("Login successful",
                    Map.of("id", user.getId(), "name", user.getName(), "email", user.getEmail())));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/logout")
    public ResponseEntity<ApiResponse<Void>> logout() {
        // JWT/session invalidation would go here in production
        return ResponseEntity.ok(ApiResponse.ok("Logged out successfully", null));
    }
}
