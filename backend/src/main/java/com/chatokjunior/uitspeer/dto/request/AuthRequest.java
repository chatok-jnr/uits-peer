package com.chatokjunior.uitspeer.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

public class AuthRequest {
    @Data
    @Builder
    public static class Register {
        @NotBlank(message = "Full Name is required")
        private String fullName;

        @Email(message = "Email is invalid")
        @NotBlank(message = "Email is Required")
        private String email;

        @NotNull(message = "Date of birth is required")
        private LocalDate dateOfBirth;

        private String profilePicUrl;
        private String phone;
        private String gender;

        @NotBlank(message = "Password is required")
        private String password;
    }

    @Data
    @Builder
    public static class Login {
        @Email(message = "Email is invalid")
        @NotBlank(message = "Email is required")
        private String email;

        @NotBlank(message = "Password is required")
        private String password;
    }

    @Data
    @Builder
    public static class Update {
        private String fullName;
        private LocalDate dateOfBirth;
        private String profilePicUrl;
        private String phone;
        private String gender;
        private String password;
    }
}
