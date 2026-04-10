package com.chatokjunior.uitspeer.dto.response;

import com.chatokjunior.uitspeer.entity.User;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Builder;
import lombok.Data;
import org.springframework.cglib.core.Local;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.*;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class AuthResponse {

    @Data
    @Builder
    public static class TokenResponse {
        private String refreshToken;
        private String jwtToken;
        private long expiresIn;
        private UserResponse user;
    }

    @Data
    @Builder
    public static class UserResponse {
        private UUID id;
        private String fullName;
        private String email;
        private LocalDate dateOfBirth;
        private String profilePicUrl;
        private String phone;
        private String gender;
        private OffsetDateTime createdAt;
        private OffsetDateTime updatedAt;
    }
}
