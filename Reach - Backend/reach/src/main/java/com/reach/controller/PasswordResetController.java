package com.reach.controller;

import com.reach.dto.ForgotPasswordRequest;
import com.reach.dto.ResetRequest;
import com.reach.service.PasswordResetService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth") // Use your React port (5173 for Vite, 3000 for CRA)
public class PasswordResetController {

    private final PasswordResetService passwordResetService;

    public PasswordResetController(PasswordResetService passwordResetService) {
        this.passwordResetService = passwordResetService;
    }

    // 1. User enters email on "Forgot Password" modal
    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(@Valid @RequestBody ForgotPasswordRequest request) {
        try {
            passwordResetService.processForgotPassword(request.getEmail());
            // We return 200 OK even if email doesn't exist for security
            return ResponseEntity.ok("If an account exists with this email, a reset link has been sent.");
        } catch (Exception e) {
            // Log the error internally
            return ResponseEntity.ok("If an account exists with this email, a reset link has been sent.");
        }
    }

    // 2. User submits the "New Password" form
    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(@Valid @RequestBody ResetRequest request) {
        try {
            passwordResetService.updatePassword(request.getToken(), request.getNewPassword());
            return ResponseEntity.ok("Password has been reset successfully.");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}