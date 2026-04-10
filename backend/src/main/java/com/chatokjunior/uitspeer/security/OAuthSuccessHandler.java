package com.chatokjunior.uitspeer.security;

import com.chatokjunior.uitspeer.dto.response.AuthResponse;
import com.chatokjunior.uitspeer.service.AuthService;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.util.UriComponentsBuilder;

import java.io.IOException;

@Slf4j
@Component
@RequiredArgsConstructor
public class OAuthSuccessHandler implements AuthenticationSuccessHandler {

    private final AuthService authService;

    @Value("${app.oauth2.redirectUri:http://localhost:5173/oauth2/redirect}")
    private String redirectUri;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request,
                                        HttpServletResponse response,
                                        Authentication authentication) throws IOException, ServletException {
        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();

        String email = oAuth2User.getAttribute("email");
        String fullName = oAuth2User.getAttribute("name");
        String profilePicUrl = oAuth2User.getAttribute("picture");

        if (email == null || email.isBlank()) {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, "OAuth2 provider did not return an email");
            return;
        }

        AuthResponse.TokenResponse tokenResponse = authService.loginWithOAuth2(email, fullName, profilePicUrl);

        String finalRedirectUrl = UriComponentsBuilder
                .fromUriString(redirectUri)
                .queryParam("token", tokenResponse.getJwtToken())
                .build(true)
                .toUriString();

        response.sendRedirect(finalRedirectUrl);
    }
}
