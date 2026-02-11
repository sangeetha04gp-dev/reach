package com.reach.service;

import com.reach.dto.UserResponse;
import com.reach.entity.User;

public class UserMapper {
    public static UserResponse toResponse(User user) {
        if (user == null) return null;

        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setEmail(user.getEmail());
        response.setEnabled(user.isEnabled()); // Corrected method name
        response.setProfileCompleted(user.isProfileCompleted());
        
        if (user.getRole() != null) {
            response.setRole(user.getRole().name());
        }
        
        return response;
    }
}