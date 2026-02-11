package com.reach.service;

public interface PasswordResetService {
    void processForgotPassword(String email);
    void updatePassword(String token, String newPassword);
}