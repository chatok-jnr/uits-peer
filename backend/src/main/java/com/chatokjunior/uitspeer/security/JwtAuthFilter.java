package com.chatokjunior.uitspeer.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtAuthFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final CustomUserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {

        // Get authorization header
        final String authHeader = request.getHeader("Authorization");

        // If not jwt then skip this filter chain entirely
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        // extract the token
        final String jwt = authHeader.substring(7);

        // extract the username
        final String userEmail = jwtService.extractUsername(jwt);

        // Only proceed if email found and no auth set yet
        if (userEmail != null &&
                SecurityContextHolder.getContext().getAuthentication() == null) {

            // load user from db
            UserDetails userDetails = userDetailsService.loadUserByUsername(userEmail);

            // validate the token
            if (jwtService.isTokenValid(jwt, userDetails)) {

                // create auth object and set it in the securityContext
                UsernamePasswordAuthenticationToken authToken = new
                        UsernamePasswordAuthenticationToken(
                        userDetails,
                        null, // no credentials needed after jwt validated
                        userDetails.getAuthorities()
                );

                authToken.setDetails(
                        new WebAuthenticationDetailsSource().buildDetails(request)
                );

                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }

        // continue to next filter always call this
        filterChain.doFilter(request, response);

    }
}
