package com.chatokjunior.uitspeer.security;

import com.chatokjunior.uitspeer.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {
    private final UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        com.chatokjunior.uitspeer.entity.User appUser = userRepository.findByEmail(username)
                .orElseThrow(() ->
                        new UsernameNotFoundException(username)
                );

        return User.withUsername(appUser.getEmail())
                .password(appUser.getPassword())
                .authorities(appUser.getAuthorities())
                .accountLocked(appUser.isBanned())
                .disabled(!appUser.isVerified())
                .build();
    }
}
