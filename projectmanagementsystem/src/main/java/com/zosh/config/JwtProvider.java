package com.zosh.config;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Component
public class JwtProvider {
    private static final Logger logger = LoggerFactory.getLogger(JwtProvider.class);
    private static final SecretKey SECRET_KEY = Keys.hmacShaKeyFor(
            JwtConstant.SECRET_KEY.getBytes(StandardCharsets.UTF_8)
    );
    private static final long EXPIRATION_TIME_MS = 86400000; // 24 hours

    public static String generateToken(Authentication auth) {
        if (auth == null || auth.getName() == null) {
            throw new IllegalArgumentException("Authentication object cannot be null");
        }

        return Jwts.builder()
                .subject(auth.getName()) // Standard claim (preferred over .claim("email"))
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME_MS))
                .signWith(SECRET_KEY, Jwts.SIG.HS256) // Explicit algorithm
                .compact();
    }

    public static String getEmailFromToken(String jwt) {
        try {
            jwt = jwt.replace("Bearer ", "").trim(); // Handle "Bearer " prefix if present

            Claims claims = Jwts.parser()
                    .verifyWith(SECRET_KEY)
                    .build()
                    .parseSignedClaims(jwt)
                    .getPayload();

            return claims.getSubject(); // Retrieve email from subject
        } catch (ExpiredJwtException e) {
            logger.error("JWT expired: {}", e.getMessage());
            throw new RuntimeException("Token expired");
        } catch (MalformedJwtException e) {
            logger.error("Malformed JWT: {}", jwt);
            throw new RuntimeException("Invalid token format");
        } catch (Exception e) {
            logger.error("JWT validation failed: {}", e.getMessage());
            throw new RuntimeException("Token validation failed");
        }
    }
}