package com.reach.dto;

public class AuthResponse {
    private String token;
    private String refreshToken;
    private String email;
    private String role;
    private boolean profileCompleted;

    public AuthResponse() {}

    public AuthResponse(String token, String refreshToken, String email, String role, boolean profileCompleted) {
        this.token = token;
        this.email = email;
        this.role = role;
        this.refreshToken = refreshToken;
        this.profileCompleted = profileCompleted;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getRefreshToken() { return refreshToken; }
    public void setRefreshToken(String refreshToken) { this.refreshToken = refreshToken; }

    public boolean isProfileCompleted() { return profileCompleted; }
    public void setProfileCompleted(boolean profileCompleted) { this.profileCompleted = profileCompleted; }
}