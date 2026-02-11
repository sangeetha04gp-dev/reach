package com.reach.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class OAuth2RoleFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        // When the frontend initiates OAuth: /oauth2/authorization/google?role=BRAND
        if (request.getRequestURI().contains("/oauth2/authorization/")) {
            String role = request.getParameter("role");
            System.out.println("DEBUG: OAuth2RoleFilter - URI: " + request.getRequestURI());
            System.out.println("DEBUG: OAuth2RoleFilter - Captured role param: " + role);
            if (role != null) {
                Cookie cookie = new Cookie("login_portal", role.toUpperCase());
                cookie.setPath("/");
                cookie.setHttpOnly(true);
                cookie.setMaxAge(300); // 5 minutes
                response.addCookie(cookie);
                System.out.println("DEBUG: OAuth2RoleFilter - Cookie 'login_portal' set to: " + cookie.getValue());
            } else {
                System.out.println("DEBUG: OAuth2RoleFilter - No role param found!");
            }
        }

        filterChain.doFilter(request, response);
    }
}
