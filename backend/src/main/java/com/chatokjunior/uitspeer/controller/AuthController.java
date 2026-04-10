package com.chatokjunior.uitspeer.controller;

import com.chatokjunior.uitspeer.dto.request.AuthRequest;
import com.chatokjunior.uitspeer.dto.response.AuthResponse;
import com.chatokjunior.uitspeer.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/signup")
    public ResponseEntity<AuthResponse.TokenResponse> signup(
            @Valid
            @RequestBody
            AuthRequest.Register request
    ) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(authService.signup(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse.TokenResponse> login(
            @Valid
            @RequestBody
            AuthRequest.Login request
    ) {
        return ResponseEntity.ok(authService.login(request));
    }

    @GetMapping("/oauth2/google")
    public ResponseEntity<Map<String, String>> googleOauth2LoginPath() {
        return ResponseEntity.ok(Map.of("authorizationPath", authService.getGoogleAuthorizationPath()));
    }

    @GetMapping("/me")
    public ResponseEntity<AuthResponse.UserResponse> me(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getPrincipal())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        return ResponseEntity.ok(authService.getMe(authentication.getName()));
    }
}
