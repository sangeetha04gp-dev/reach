package com.reach.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "brand_profiles")
public class BrandProfile {

    @Id
    private Long id; // Matches User ID

    // MapsId tells Hibernate: "Use the ID from the 'user' field as my Primary Key"
    @OneToOne
    @MapsId
    @JoinColumn(name = "user_id")
    private User user;

    private String companyName;
    private String industry; // e.g., "Tech", "Fashion"
    private String website;
    private String location;
    private String instagramHandle;
    private String companySize;
    private String logoUrl;

    @Column(length = 1000) // Allow longer text
    private String description;

    public BrandProfile() {}

    public BrandProfile(Long id,
                        User user,
                        String companyName,
                        String industry,
                        String website,
                        String location,
                        String instagramHandle,
                        String companySize,
                        String logoUrl,
                        String description) {
        this.id = id;
        this.user = user;
        this.companyName = companyName;
        this.industry = industry;
        this.website = website;
        this.location = location;
        this.instagramHandle = instagramHandle;
        this.companySize = companySize;
        this.logoUrl = logoUrl;
        this.description = description;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getIndustry() { return industry; }
    public void setIndustry(String industry) { this.industry = industry; }

    public String getWebsite() { return website; }
    public void setWebsite(String website) { this.website = website; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getInstagramHandle() { return instagramHandle; }
    public void setInstagramHandle(String instagramHandle) { this.instagramHandle = instagramHandle; }

    public String getCompanySize() { return companySize; }
    public void setCompanySize(String companySize) { this.companySize = companySize; }

    public String getLogoUrl() { return logoUrl; }
    public void setLogoUrl(String logoUrl) { this.logoUrl = logoUrl; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}