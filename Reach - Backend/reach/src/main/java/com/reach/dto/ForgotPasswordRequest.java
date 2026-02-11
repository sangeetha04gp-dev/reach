package com.reach.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class ForgotPasswordRequest {

    @NotBlank(message = "Email is required")
    @Email(message = "Please provide a valid email address")
    private String email;

    // 1. Default Constructor (Required for JSON deserialization)
    public ForgotPasswordRequest() {
    }

    // 2. Constructor with fields (Optional, but helpful)
    public ForgotPasswordRequest(String email) {
        this.email = email;
    }

    // 3. Getter (Required so the Service can read the email)
    public String getEmail() {
        return email;
    }

    // 4. Setter (Required so Spring can inject the value from the request)
    public void setEmail(String email) {
        this.email = email;
    }
}