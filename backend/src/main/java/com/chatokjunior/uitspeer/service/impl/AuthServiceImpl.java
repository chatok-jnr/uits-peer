package com.chatokjunior.uitspeer.service.impl;

import com.chatokjunior.uitspeer.dto.request.AuthRequest;
import com.chatokjunior.uitspeer.dto.response.AuthResponse;
import com.chatokjunior.uitspeer.entity.GenderType;
import com.chatokjunior.uitspeer.entity.User;
import com.chatokjunior.uitspeer.entity.UserRole;
import com.chatokjunior.uitspeer.exception.AuthExceptions;
import com.chatokjunior.uitspeer.mapper.AuthMapper;
import com.chatokjunior.uitspeer.repository.AuthRepository;
import com.chatokjunior.uitspeer.security.JwtService;
import com.chatokjunior.uitspeer.service.AuthService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Locale;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {
    private static final LocalDate OAUTH_DEFAULT_DOB = LocalDate.of(1970, 1, 1);
    private static final int PROFILE_PIC_URL_MAX_LENGTH = 500;

    private final AuthRepository authRepository;
    private final AuthMapper authMapper;
    private final JwtService jwtService;
    private final ObjectProvider<AuthenticationManager> authenticationManagerProvider;
    private final ObjectProvider<PasswordEncoder> passwordEncoderProvider;

    @Override
    public AuthResponse.TokenResponse signup(AuthRequest.Register request) {
        if (authRepository.existsByEmail(request.getEmail())) {
            throw new AuthExceptions.EmailAlreadyExistException("Email already exists: " + request.getEmail());
        }

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .dateOfBirth(request.getDateOfBirth())
            .profilePicUrl(sanitizeProfilePicUrl(request.getProfilePicUrl()))
                .phone(request.getPhone())
                .gender(parseGender(request.getGender()))
                .password(passwordEncoderProvider.getObject().encode(request.getPassword()))
                .role(UserRole.USER)
                .isVerified(true)
                .isBanned(false)
                .build();

        User savedUser = authRepository.save(user);
        return buildTokenResponse(savedUser);
    }

    @Override
    public AuthResponse.TokenResponse login(AuthRequest.Login authRequest) {
        AuthenticationManager authenticationManager = authenticationManagerProvider.getObject();
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(authRequest.getEmail(), authRequest.getPassword())
        );

        User user = authRepository.findByEmail(authRequest.getEmail())
                .orElseThrow(() -> new AuthExceptions.UserNotFoundException("User not found with email: " + authRequest.getEmail()));

        return buildTokenResponse(user);
    }

    @Override
    public AuthResponse.TokenResponse loginWithOAuth2(String email, String fullName, String profilePicUrl) {
        String safeProfilePicUrl = sanitizeProfilePicUrl(profilePicUrl);

        User user = authRepository.findByEmail(email)
                .orElseGet(() -> authRepository.save(
                        User.builder()
                                .fullName(resolveName(fullName, email))
                                .email(email)
                                .dateOfBirth(OAUTH_DEFAULT_DOB)
                    .profilePicUrl(safeProfilePicUrl)
                                .gender(GenderType.Other)
                                .password(passwordEncoderProvider.getObject().encode(UUID.randomUUID().toString()))
                                .role(UserRole.USER)
                                .isVerified(true)
                                .isBanned(false)
                                .build()
                ));

        if (safeProfilePicUrl != null && !safeProfilePicUrl.equals(user.getProfilePicUrl())) {
            user.setProfilePicUrl(safeProfilePicUrl);
            user = authRepository.save(user);
        }

        return buildTokenResponse(user);
    }

    @Override
    public String getGoogleAuthorizationPath() {
        return "/oauth2/authorization/google";
    }

    @Override
    public AuthResponse.UserResponse updateProfile(AuthRequest.Update authRequest) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    @Override
    public AuthResponse.UserResponse getMe(String email) {
        User user = authRepository.findByEmail(email)
                .orElseThrow(() -> new AuthExceptions.UserNotFoundException("User not found with email: " + email));
        return authMapper.userResponse(user);
    }

    @Override
    public void deleteProfile(String email) {
        User user = authRepository.findByEmail(email)
                .orElseThrow(() -> new AuthExceptions.UserNotFoundException("User not found with email: " + email));
        authRepository.delete(user);
    }

    private AuthResponse.TokenResponse buildTokenResponse(User user) {
        UserDetails userDetails = org.springframework.security.core.userdetails.User
                .withUsername(user.getEmail())
                .password(user.getPassword() == null ? "" : user.getPassword())
                .authorities(user.getAuthorities())
                .build();

        String token = jwtService.generateToken(userDetails);

        return AuthResponse.TokenResponse.builder()
                .refreshToken(null)
                .jwtToken(token)
                .expiresIn(jwtService.getJwtExpiration())
                .user(authMapper.userResponse(user))
                .build();
    }

    private GenderType parseGender(String gender) {
        if (gender == null || gender.isBlank()) {
            return GenderType.Other;
        }

        String normalized = gender.trim().toLowerCase(Locale.ROOT);
        return switch (normalized) {
            case "male" -> GenderType.Male;
            case "female" -> GenderType.Female;
            default -> GenderType.Other;
        };
    }

    private String resolveName(String fullName, String email) {
        if (fullName != null && !fullName.isBlank()) {
            return fullName;
        }
        if (email != null && email.contains("@")) {
            return email.substring(0, email.indexOf('@'));
        }
        return "OAuth User";
    }

    private String sanitizeProfilePicUrl(String profilePicUrl) {
        if (profilePicUrl == null) {
            return null;
        }

        String trimmed = profilePicUrl.trim();
        if (trimmed.isEmpty()) {
            return null;
        }

        if (trimmed.length() <= PROFILE_PIC_URL_MAX_LENGTH) {
            return trimmed;
        }

        log.warn("OAuth profile picture URL exceeds {} characters. URL will be ignored.", PROFILE_PIC_URL_MAX_LENGTH);
        return null;
    }
}
