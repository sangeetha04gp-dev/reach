package com.reach.service.impl;

import com.reach.Exception.AccountNotVerifiedException;
import com.reach.Exception.ResourceAlreadyExistsException;
import com.reach.dto.*;
import com.reach.entity.*;
import com.reach.entity.enums.Role;
import com.reach.repository.UserRepository;
import com.reach.security.JwtUtils;
import com.reach.service.UserService;
import com.reach.service.EmailService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.reach.service.RefreshTokenService;

import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;
    private final AuthenticationManager authenticationManager;
    private final EmailService emailService;
    private final RefreshTokenService refreshTokenService;

    public UserServiceImpl(UserRepository userRepository, 
                           PasswordEncoder passwordEncoder, 
                           JwtUtils jwtUtils, 
                           AuthenticationManager authenticationManager,
                           EmailService emailService,
                           RefreshTokenService refreshTokenService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtils = jwtUtils;
        this.authenticationManager = authenticationManager;
        this.emailService = emailService;
        this.refreshTokenService = refreshTokenService;
    }

    @Override
    @Transactional
    public UserResponse createUser(UserCreateRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ResourceAlreadyExistsException("Email '" + request.getEmail() + "' is already in use.");
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole() != null ? request.getRole() : Role.CREATOR);
        user.setEnabled(true);
        user.setProfileCompleted(false);
        
        String token = UUID.randomUUID().toString();
        user.setVerificationToken(token);

        User savedUser = userRepository.save(user);

        try {
            emailService.sendVerificationEmail(savedUser.getEmail(), token);
        } catch (Exception e) {
            System.err.println("Email failed: " + e.getMessage());
        }

        return mapToResponse(savedUser);
    }

    @Override
    public AuthResponse login(LoginRequest request) {

    User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new RuntimeException("No such credentials exist."));

    if (request.getRole() != null && !user.getRole().toString().equalsIgnoreCase(request.getRole().toString())) {
        throw new RuntimeException("No such credentials exist for this portal.");
    }

    if (!user.isEnabled()) {
        throw new AccountNotVerifiedException("Please verify your email address before logging in.");
    }
    
    authenticationManager.authenticate(
        new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
    );

    String token = jwtUtils.generateToken(user.getEmail());
    RefreshToken refreshToken = refreshTokenService.createRefreshToken(user.getEmail());
    return new AuthResponse(token, refreshToken.getToken(), user.getEmail(), user.getRole().toString(), user.isProfileCompleted());
    }

    @Override
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public UserResponse getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return mapToResponse(user);
    }

    @Override
    @Transactional
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    @Override
    @Transactional
    public boolean verifyUser(String token) {
        User user = userRepository.findByVerificationToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid verification token"));
        
        user.setEnabled(true);
        user.setVerificationToken(null);
        userRepository.save(user);
        return true;
    }

    private UserResponse mapToResponse(User user) {
        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole().toString());
        response.setEnabled(user.isEnabled());
        response.setProfileCompleted(user.isProfileCompleted());

        // Map Creator Profile (updated fields)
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

        // Map Brand Profile (updated fields)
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
    @Override
    public UserResponse getUserByEmail(String email) {
    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
    return mapToResponse(user);
    }
    
    @Transactional
    public void resendVerificationToken(String email) {
    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    if (user.isEnabled()) {
        throw new RuntimeException("This account is already verified. Please login.");
    }

    String newToken = UUID.randomUUID().toString();
    user.setVerificationToken(newToken);
    userRepository.save(user);
    emailService.sendVerificationEmail(user.getEmail(), newToken);
    }

    @Override
    public AuthResponse refreshToken(TokenRefreshRequest request) {
    String oldTokenString = request.getRefreshToken();
    
    // 1. Verify the old one (checks if it exists and is not expired)
    RefreshToken oldToken = refreshTokenService.verifyRefreshToken(oldTokenString);
    
    // 2. ROTATE: Delete old, create new
    RefreshToken newRefreshToken = refreshTokenService.rotateRefreshToken(oldToken);

    // 3. Generate New Access Token
    User user = newRefreshToken.getUser();
    String newAccessToken = jwtUtils.generateToken(user.getEmail());

    // 4. Return BOTH new tokens
    return new AuthResponse(newAccessToken, newRefreshToken.getToken(), user.getEmail(), user.getRole().toString(), user.isProfileCompleted());
}
}