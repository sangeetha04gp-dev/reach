package com.reach.entity;

import com.reach.entity.enums.Role;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    private Role role;

    private boolean isEnabled = true; 
    
    @Column(nullable = false)
    private boolean profileCompleted = false; 
    
    private String verificationToken;

    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL)
    private CreatorProfile creatorProfile;

    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL)
    private BrandProfile brandProfile;

    // --- ADDED RELATIONSHIP ---
    // This ensures that deleting a user deletes all their password tokens
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<PasswordResetToken> passwordResetTokens = new ArrayList<>();

    // Standard No-Args Constructor
    public User() {
    }

    // Standard All-Args Constructor
    public User(Long id, String email, String password, Role role, boolean isEnabled, boolean profileCompleted, String verificationToken, CreatorProfile creatorProfile, List<PasswordResetToken> passwordResetTokens) {
        this.id = id;
        this.email = email;
        this.password = password;
        this.role = role;
        this.isEnabled = isEnabled;
        this.profileCompleted = profileCompleted;
        this.verificationToken = verificationToken;
        this.creatorProfile = creatorProfile;
        this.passwordResetTokens = passwordResetTokens;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }

    public boolean isEnabled() { return isEnabled; }
    public void setEnabled(boolean enabled) { isEnabled = enabled; }

    public boolean isProfileCompleted() { return profileCompleted; }
    public void setProfileCompleted(boolean profileCompleted) { this.profileCompleted = profileCompleted; }

    public String getVerificationToken() { return verificationToken; }
    public void setVerificationToken(String verificationToken) { this.verificationToken = verificationToken; }

    public CreatorProfile getCreatorProfile() { return creatorProfile; }
    public void setCreatorProfile(CreatorProfile creatorProfile) { this.creatorProfile = creatorProfile; }

    public BrandProfile getBrandProfile() { return brandProfile; }
    public void setBrandProfile(BrandProfile brandProfile) { this.brandProfile = brandProfile; }

    public List<PasswordResetToken> getPasswordResetTokens() { return passwordResetTokens; }
    public void setPasswordResetTokens(List<PasswordResetToken> passwordResetTokens) { this.passwordResetTokens = passwordResetTokens; }
}