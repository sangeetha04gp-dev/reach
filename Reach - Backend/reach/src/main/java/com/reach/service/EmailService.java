package com.reach.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendVerificationEmail(String to, String token) {
        // Verification usually goes to the Backend API directly
        String url = "http://localhost:8080/api/users/verify?token=" + token;
        
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("Reach - Verify Your Account");
        message.setText("Welcome to Reach! Click the link below to verify your account:\n" + url);
        
        mailSender.send(message);
    }

    // --- ADD THIS METHOD ---
    public void sendPasswordResetEmail(String to, String token) {
        // Reset Password link MUST go to your React Frontend (Port 3000)
        // This is where the "New Password" form will live.
        String url = "http://localhost:5173/reset-password?token=" + token;

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("Reach - Reset Your Password");
        message.setText("You requested a password reset. Click the link below to set a new password:\n" + 
                        url + "\n\nThis link will expire in 15 minutes.");
        
        mailSender.send(message);
    }
}