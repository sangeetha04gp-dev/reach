package com.reach.controller;

import com.reach.dto.ProfileDTO;
import com.reach.dto.UserResponse;
import com.reach.service.ProfileService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    // 1. Update Creator Profile
    @PostMapping("/creator")
    public ResponseEntity<UserResponse> updateCreator(Authentication auth, @Valid @RequestBody ProfileDTO.CreatorUpdate request) {
        String email = auth.getName(); // JWT automatically gives us the email
        UserResponse response = profileService.updateCreatorProfile(email, request);
        return ResponseEntity.ok(response);
    }

    // 2. Update Brand Profile
    @PostMapping("/brand")
    public ResponseEntity<UserResponse> updateBrand(Authentication auth, @Valid @RequestBody ProfileDTO.BrandUpdate request) {
        String email = auth.getName();
        UserResponse response = profileService.updateBrandProfile(email, request);
        return ResponseEntity.ok(response);
    }

    /**
     * 3. Get My Profile
     * We can just use the existing /api/users/profile if we want, 
     * but strictly speaking, this is a clean place for profile-specific actions.
     * Use the one in UserController for now as it already works!
     */
}