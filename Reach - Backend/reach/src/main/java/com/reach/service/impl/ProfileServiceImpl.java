package com.reach.service.impl;

import com.reach.dto.*;
import com.reach.entity.*;
import com.reach.entity.enums.Niche;
import com.reach.repository.*;
import com.reach.service.ProfileService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProfileServiceImpl implements ProfileService {

    private final UserRepository userRepository;
    private final CreatorProfileRepository creatorRepository;
    private final BrandProfileRepository brandRepository;

    public ProfileServiceImpl(UserRepository userRepository, CreatorProfileRepository creatorRepository, BrandProfileRepository brandRepository) {
        this.userRepository = userRepository;
        this.creatorRepository = creatorRepository;
        this.brandRepository = brandRepository;
    }

    @Override
    @Transactional
    public UserResponse updateCreatorProfile(String email, ProfileDTO.CreatorUpdate request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Get or Create Profile
        CreatorProfile profile = user.getCreatorProfile();
        if (profile == null) {
            profile = new CreatorProfile();
            profile.setUser(user);
            user.setCreatorProfile(profile);
        }

        // Update Fields
        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setBio(request.getBio());
        profile.setAddress(request.getAddress());
        profile.setCity(request.getCity());
        profile.setState(request.getState());
        profile.setCountry(request.getCountry());
        profile.setPincode(request.getPincode());
        profile.setPhoneNumber(request.getPhoneNumber());
        profile.setPhoneExtension(request.getPhoneExtension());
        
        profile.setInstagramHandle(request.getInstagramHandle());
        profile.setYoutubeChannelName(request.getYoutubeChannelName());
        profile.setPricePerPost(request.getPricePerPost());
        profile.setPricePerReel(request.getPricePerReel());
        profile.setPricePerStory(request.getPricePerStory());
        profile.setPortfolioLinks(request.getPortfolioLinks());
        profile.setProfilePictureUrl(request.getProfilePictureUrl());
        profile.setCurrency(request.getCurrency()); 

        // Handle Niche Enum safely
        try {
            if (request.getNiche() != null) {
                profile.setNiche(Niche.valueOf(request.getNiche().toUpperCase()));
            }
        } catch (IllegalArgumentException e) {
            // invalid niche value - keep existing niche or handle as needed
        }
        
        // Mark profile as completed
        user.setProfileCompleted(true);
        userRepository.save(user);

        return mapToResponse(user);
    }

    @Override
    @Transactional
    public UserResponse updateBrandProfile(String email, ProfileDTO.BrandUpdate request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        BrandProfile profile = user.getBrandProfile();
        if (profile == null) {
            profile = new BrandProfile();
            profile.setUser(user);
            user.setBrandProfile(profile);
        }

        profile.setCompanyName(request.getCompanyName());
        profile.setIndustry(request.getIndustry());
        profile.setWebsite(request.getWebsite());
        profile.setLocation(request.getLocation());
        profile.setDescription(request.getDescription());
        profile.setInstagramHandle(request.getInstagramHandle());
        profile.setCompanySize(request.getCompanySize());
        profile.setLogoUrl(request.getLogoUrl());

        user.setProfileCompleted(true);
        userRepository.save(user);
        
        return mapToResponse(user);
    }

    // Helper to return updated user info
    private UserResponse mapToResponse(User user) {
        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole().toString());
        response.setEnabled(user.isEnabled());
        response.setProfileCompleted(user.isProfileCompleted());

        // Map Creator Profile
        if (user.getCreatorProfile() != null) {
            UserResponse.CreatorProfileDTO dto = new UserResponse.CreatorProfileDTO();
            CreatorProfile cp = user.getCreatorProfile();
            dto.setFirstName(cp.getFirstName());
            dto.setLastName(cp.getLastName());
            dto.setBio(cp.getBio());
            dto.setAddress(cp.getAddress());
            dto.setCity(cp.getCity());
            dto.setState(cp.getState());
            dto.setCountry(cp.getCountry());
            dto.setPincode(cp.getPincode());
            dto.setPhoneNumber(cp.getPhoneNumber());
            dto.setPhoneExtension(cp.getPhoneExtension());
            dto.setInstagramHandle(cp.getInstagramHandle());
            dto.setYoutubeChannelName(cp.getYoutubeChannelName());
            if (cp.getNiche() != null) dto.setNiche(cp.getNiche().toString());
            dto.setPricePerPost(cp.getPricePerPost());
            dto.setPricePerReel(cp.getPricePerReel());
            dto.setPricePerStory(cp.getPricePerStory());
            dto.setPortfolioLinks(cp.getPortfolioLinks());
            dto.setProfilePictureUrl(cp.getProfilePictureUrl());
            dto.setCurrency(cp.getCurrency()); 
            
            response.setCreatorProfile(dto);
        }

        // Map Brand Profile
        if (user.getBrandProfile() != null) {
            UserResponse.BrandProfileDTO dto = new UserResponse.BrandProfileDTO();
            BrandProfile bp = user.getBrandProfile();
            dto.setCompanyName(bp.getCompanyName());
            dto.setIndustry(bp.getIndustry());
            dto.setWebsite(bp.getWebsite());
            dto.setLocation(bp.getLocation());
            dto.setDescription(bp.getDescription());
            dto.setInstagramHandle(bp.getInstagramHandle());
            dto.setCompanySize(bp.getCompanySize());
            dto.setLogoUrl(bp.getLogoUrl());
            
            response.setBrandProfile(dto);
        }

        return response;
    }
}