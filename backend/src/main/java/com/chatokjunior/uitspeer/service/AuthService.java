package com.chatokjunior.uitspeer.service;

import com.chatokjunior.uitspeer.dto.request.AuthRequest;
import com.chatokjunior.uitspeer.dto.response.AuthResponse;

public interface AuthService {
    AuthResponse.TokenResponse signup(AuthRequest.Register authRequest);
    AuthResponse.TokenResponse login(AuthRequest.Login authRequest);
    AuthResponse.TokenResponse loginWithOAuth2(String email, String fullName, String profilePicUrl);
    String getGoogleAuthorizationPath();
    AuthResponse.UserResponse updateProfile(AuthRequest.Update authRequest);
    AuthResponse.UserResponse getMe(String email);
    void deleteProfile(String email);
}
