package com.chatokjunior.uitspeer.repository;

import com.chatokjunior.uitspeer.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.*;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
    Optional<User> findByEmail(String email);
    Optional<User> findByUsername(String username);
    Optional<User> findByFullName(String fullName);

    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
}
