package com.reach.dto;

import com.reach.entity.enums.Role;
import jakarta.validation.constraints.*;


public class UserCreateRequest {

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Password is required")
    @Pattern(
        regexp = "^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z]).{8,}$", 
        message = "Password must be at least 8 characters long and contain at least one letter and one number"
    )
    private String password;

    private Role role;

    // --- MANUALLY ADDED CONSTRUCTORS ---
    public UserCreateRequest() {}

    // --- MANUALLY ADDED GETTERS AND SETTERS ---
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
}