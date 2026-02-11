package com.reach.service;

import com.reach.dto.AuthResponse;
import com.reach.dto.LoginRequest;
import com.reach.dto.UserCreateRequest;
import com.reach.dto.UserResponse;
import com.reach.dto.TokenRefreshRequest;
import java.util.List;

public interface UserService {

    UserResponse createUser(UserCreateRequest request);

    // Changed from List<User> to List<UserResponse>
    List<UserResponse> getAllUsers();

    // Changed from Optional<User> to UserResponse for cleaner Controller logic
    UserResponse getUserById(Long id);

    void deleteUser(Long id);
    boolean verifyUser(String token);
    AuthResponse login(LoginRequest request);
    UserResponse getUserByEmail(String email);
    void resendVerificationToken(String email);
    AuthResponse refreshToken(TokenRefreshRequest request);
    
}