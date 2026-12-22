package com.agrimarket.auth;

import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import static org.junit.jupiter.api.Assertions.*;

class AuthControllerTest {
    @Test
    void passwordEncoderMatchesHash() {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        String hash = encoder.encode("Secret@123");
        assertTrue(encoder.matches("Secret@123", hash));
        assertFalse(encoder.matches("WrongPass", hash));
    }
}
