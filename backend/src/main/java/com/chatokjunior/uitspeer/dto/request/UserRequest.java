package com.chatokjunior.uitspeer.dto.request;

import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

public class UserRequest {
    @Data
    @Builder
    public class Register {
        private String fullName;
        private String username;
        private String email;
        private LocalDate dateOfBirth;
        private String profilePicUrl;
        private String phone;
        private String gender;
        private String password;
    }

    @Data
    @Builder
    public class Login {
        private String email;
        private String password;
    }

    @Data
    @Builder
    public class Update {
        private String fullName;
        private LocalDate dateOfBirth;
        private String profilePicUrl;
        private String phone;
        private String gender;
        private String password;
    }
}
