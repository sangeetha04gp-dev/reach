package com.reach.config;

import java.util.Arrays;
import java.util.List;

import org.springframework.security.oauth2.client.web.OAuth2AuthorizationRequestRedirectFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.reach.security.CustomOAuth2SuccessHandler;
import com.reach.security.JwtAuthenticationFilter;
import com.reach.security.OAuth2RoleFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;
    private final AuthenticationProvider authenticationProvider;
    private final CustomOAuth2SuccessHandler oauth2SuccessHandler;
    private final OAuth2RoleFilter oauth2RoleFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthFilter, 
                          AuthenticationProvider authenticationProvider, 
                          CustomOAuth2SuccessHandler oauth2SuccessHandler,
                          OAuth2RoleFilter oauth2RoleFilter) {
        this.jwtAuthFilter = jwtAuthFilter;
        this.authenticationProvider = authenticationProvider;
        this.oauth2SuccessHandler = oauth2SuccessHandler;
        this.oauth2RoleFilter = oauth2RoleFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            // 1. Disable CSRF (not needed for stateless JWT APIs)
            .csrf(AbstractHttpConfigurer::disable)
            
            // 2. Add CORS Configuration so React (Port 5173) can talk to us
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            
            // 3. Define Public vs Private Routes
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(
                    "/api/users/**",
                    "/api/auth/**",
                    "/login/**",           // REQUIRED for OAuth
                    "/oauth2/**",          // REQUIRED for OAuth
                    "/favicon.ico",
                    "/error"
                ).permitAll() // Publicly accessible
                .anyRequest().authenticated() // Everything else (like /profile) needs JWT
            )
            
            // 4. Make it Stateless (No Cookies/Sessions)
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED))
            
            // 5. Link the Auth Provider (from ApplicationConfig)
            .authenticationProvider(authenticationProvider)
            
            // 6. Run our filters
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
            .addFilterBefore(oauth2RoleFilter, OAuth2AuthorizationRequestRedirectFilter.class)

            .oauth2Login(oauth -> oauth
                .authorizationEndpoint(auth -> auth
                    .baseUri("/oauth2/authorization")
                )
                .redirectionEndpoint(red -> red
                    .baseUri("/login/oauth2/code/*")
                )
                .successHandler(oauth2SuccessHandler)
            );

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        
        // Allow the React frontend URL
        configuration.setAllowedOrigins(List.of("http://localhost:5173")); 
        
        // Allow common HTTP methods
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        
        // Allow all headers (Content-Type, Authorization, etc.)
        configuration.setAllowedHeaders(List.of("*"));
        
        // Allow sending credentials (if needed later)
        configuration.setAllowCredentials(true);
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}