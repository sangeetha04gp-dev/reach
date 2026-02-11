package com.reach.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class ResetRequest {

    @NotBlank(message = "Token is missing")
    private String token;

    @NotBlank(message = "Password is required")
    @Pattern(
        regexp = "^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z]).{8,}$", 
        message = "Password must be at least 8 characters long and contain at least one letter and one number"
    )
    private String newPassword;

    // 1. Default Constructor
    public ResetRequest() {
    }

    // 2. Full Constructor
    public ResetRequest(String token, String newPassword) {
        this.token = token;
        this.newPassword = newPassword;
    }

    // 3. Getters
    public String getToken() {
        return token;
    }

    public String getNewPassword() {
        return newPassword;
    }

    // 4. Setters
    public void setToken(String token) {
        this.token = token;
    }

    public void setNewPassword(String newPassword) {
        this.newPassword = newPassword;
    }
}