package com.chatokjunior.uitspeer.repository;

import com.chatokjunior.uitspeer.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.*;

@Repository
public interface AuthRepository extends JpaRepository<User, UUID> {
    Optional<User> findByEmail(String email);
    Optional<User> findByFullName(String fullName);

    boolean existsByEmail(String email);
}
