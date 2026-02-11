package com.reach.security;

import com.reach.entity.User;
import com.reach.entity.enums.Role;
import com.reach.repository.UserRepository;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.util.UUID;

@Component
public class CustomOAuth2SuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

    private final JwtUtils jwtUtils;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public CustomOAuth2SuccessHandler(JwtUtils jwtUtils, UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.jwtUtils = jwtUtils;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void onAuthenticationSuccess(HttpServletRequest request, 
                                        HttpServletResponse response, 
                                        Authentication authentication) throws IOException {
        
        // 1. Extract Google User Info
        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();
        String email = oAuth2User.getAttribute("email");
        
        // 2. Extract the Role from the Cookie (set by OAuth2RoleFilter)
        String stateRole = null;
        if (request.getCookies() != null) {
            System.out.println("DEBUG: CustomOAuth2SuccessHandler - Found " + request.getCookies().length + " cookies");
            for (Cookie cookie : request.getCookies()) {
                if ("login_portal".equals(cookie.getName())) {
                    stateRole = cookie.getValue();
                    System.out.println("DEBUG: CustomOAuth2SuccessHandler - found 'login_portal' cookie: " + stateRole);
                    // Clear the cookie
                    cookie.setMaxAge(0);
                    cookie.setPath("/");
                    response.addCookie(cookie);
                    break;
                }
            }
        } else {
            System.out.println("DEBUG: CustomOAuth2SuccessHandler - No cookies found in request!");
        }
        
        if (stateRole == null) {
            System.out.println("DEBUG: CustomOAuth2SuccessHandler - stateRole is NULL, defaulting to CREATOR");
        }

        Role assignedRole = (stateRole != null && stateRole.equalsIgnoreCase("BRAND")) 
                            ? Role.BRAND : Role.CREATOR;

        // 3. Find or Create the user in the database
        User user = userRepository.findByEmail(email).orElse(null);

        if (user != null) {
            // Check if existing user's role matches the portal they are using
            if (!user.getRole().equals(assignedRole)) {
                String errorUrl = String.format(
                    "http://localhost:5173/login?error=%s",
                    "role_mismatch"
                );
                getRedirectStrategy().sendRedirect(request, response, errorUrl);
                return;
            }
        } else {
            // New user: Create with the assigned role
            user = new User();
            user.setEmail(email);
            user.setRole(assignedRole);
            user.setEnabled(true); // OAuth users are pre-verified by Google
            user.setProfileCompleted(false);
            // Password can be null or a random UUID since they use OAuth
            user.setPassword(passwordEncoder.encode(UUID.randomUUID().toString()));
            user = userRepository.save(user);
        }

        // 4. Generate JWT using your existing JwtUtils
        String token = jwtUtils.generateToken(user.getEmail());

        // 5. Redirect back to React (Frontend)
        // We pass the token and the actual role from the DB
        String targetUrl = String.format(
            "http://localhost:5173/login?token=%s&role=%s&profileCompleted=%s", 
            token, 
            user.getRole().name(),
            user.isProfileCompleted()
        );
        
        getRedirectStrategy().sendRedirect(request, response, targetUrl);
    }
}