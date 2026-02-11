package com.reach.service.impl;

import com.reach.entity.PasswordResetToken;
import com.reach.entity.User;
import com.reach.repository.PasswordResetTokenRepository; // Assuming this is your Repo name
import com.reach.repository.UserRepository;
import com.reach.service.EmailService;
import com.reach.service.PasswordResetService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;


@Service
public class PasswordResetServiceImpl implements PasswordResetService {

    private final UserRepository userRepository;
    private final PasswordResetTokenRepository tokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    public PasswordResetServiceImpl(UserRepository userRepository, 
                                   PasswordResetTokenRepository tokenRepository, 
                                   PasswordEncoder passwordEncoder, 
                                   EmailService emailService) {
        this.userRepository = userRepository;
        this.tokenRepository = tokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.emailService = emailService;
    }

    @Override
    @Transactional
    public void processForgotPassword(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("If that email exists, a link has been sent."));

        if (!user.isEnabled()) {
        return; 
    }
        // Cleanup old tokens for this user
        tokenRepository.deleteByUser(user);

        String tokenString = UUID.randomUUID().toString();
        PasswordResetToken token = new PasswordResetToken(tokenString, user);
        
        tokenRepository.save(token);
        emailService.sendPasswordResetEmail(user.getEmail(), tokenString);
    }

    @Override
    @Transactional
    public void updatePassword(String tokenString, String newPassword) {
        PasswordResetToken token = tokenRepository.findByToken(tokenString)
                .orElseThrow(() -> new RuntimeException("Invalid or expired token"));

        if (token.isExpired()) {
            tokenRepository.delete(token);
            throw new RuntimeException("Token has expired");
        }

        User user = token.getUser();
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        tokenRepository.delete(token); // Consume the token
    }
}