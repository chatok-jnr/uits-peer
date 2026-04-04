package com.chatokjunior.uitspeer.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class UserAuthController {

    @GetMapping("/signup")
    public String signup() {
        return "HELLO WORLD";
    }
}
