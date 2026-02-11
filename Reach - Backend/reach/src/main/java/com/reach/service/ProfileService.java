package com.reach.service;

import com.reach.dto.ProfileDTO;
import com.reach.dto.UserResponse; // We can re-use this or create a generic response

public interface ProfileService {
    UserResponse updateCreatorProfile(String email, ProfileDTO.CreatorUpdate request);
    UserResponse updateBrandProfile(String email, ProfileDTO.BrandUpdate request);
}