package com.reach.dto;

// ...existing code...
import java.math.BigDecimal;
import java.util.List;

public class UserResponse {
    private Long id;
    private String email;
    private String role;
    private boolean isEnabled;
    private boolean profileCompleted;

    private CreatorProfileDTO creatorProfile;
    private BrandProfileDTO brandProfile;

    public UserResponse() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public boolean isEnabled() { return isEnabled; }
    public void setEnabled(boolean enabled) { this.isEnabled = enabled; }

    public boolean isProfileCompleted() { return profileCompleted; }
    public void setProfileCompleted(boolean profileCompleted) { this.profileCompleted = profileCompleted; }

    public CreatorProfileDTO getCreatorProfile() { return creatorProfile; }
    public void setCreatorProfile(CreatorProfileDTO creatorProfile) { this.creatorProfile = creatorProfile; }

    public BrandProfileDTO getBrandProfile() { return brandProfile; }
    public void setBrandProfile(BrandProfileDTO brandProfile) { this.brandProfile = brandProfile; }

    // --- Inner DTO Classes ---
    public static class CreatorProfileDTO {
        private String firstName;
        private String lastName;
        private String bio;
        private String address;
        private String city;
        private String state;
        private String country;
        private String pincode;
        private String phoneNumber;
        private String phoneExtension;
        private String instagramHandle;
        private String youtubeChannelName;
        private String niche;
        private BigDecimal pricePerPost;
        private BigDecimal pricePerReel;
        private BigDecimal pricePerStory;
        private List<String> portfolioLinks;
        private String profilePictureUrl;
        private String currency;

        public CreatorProfileDTO() {}

        public String getFirstName() { return firstName; }
        public void setFirstName(String firstName) { this.firstName = firstName; }

        public String getLastName() { return lastName; }
        public void setLastName(String lastName) { this.lastName = lastName; }

        public String getBio() { return bio; }
        public void setBio(String bio) { this.bio = bio; }

        public String getAddress() { return address; }
        public void setAddress(String address) { this.address = address; }

        public String getCity() { return city; }
        public void setCity(String city) { this.city = city; }

        public String getState() { return state; }
        public void setState(String state) { this.state = state; }

        public String getCountry() { return country; }
        public void setCountry(String country) { this.country = country; }

        public String getPincode() { return pincode; }
        public void setPincode(String pincode) { this.pincode = pincode; }

        public String getPhoneNumber() { return phoneNumber; }
        public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }

        public String getPhoneExtension() { return phoneExtension; }
        public void setPhoneExtension(String phoneExtension) { this.phoneExtension = phoneExtension; }

        public String getInstagramHandle() { return instagramHandle; }
        public void setInstagramHandle(String instagramHandle) { this.instagramHandle = instagramHandle; }

        public String getYoutubeChannelName() { return youtubeChannelName; }
        public void setYoutubeChannelName(String youtubeChannelName) { this.youtubeChannelName = youtubeChannelName; }

        public String getNiche() { return niche; }
        public void setNiche(String niche) { this.niche = niche; }

        public BigDecimal getPricePerPost() { return pricePerPost; }
        public void setPricePerPost(BigDecimal pricePerPost) { this.pricePerPost = pricePerPost; }

        public BigDecimal getPricePerReel() { return pricePerReel; }
        public void setPricePerReel(BigDecimal pricePerReel) { this.pricePerReel = pricePerReel; }

        public BigDecimal getPricePerStory() { return pricePerStory; }
        public void setPricePerStory(BigDecimal pricePerStory) { this.pricePerStory = pricePerStory; }

        public List<String> getPortfolioLinks() { return portfolioLinks; }
        public void setPortfolioLinks(List<String> portfolioLinks) { this.portfolioLinks = portfolioLinks; }

        public String getProfilePictureUrl() { return profilePictureUrl; }
        public void setProfilePictureUrl(String profilePictureUrl) { this.profilePictureUrl = profilePictureUrl; }

        public String getCurrency() { return currency; }
        public void setCurrency(String currency) { this.currency = currency; }
    }

    public static class BrandProfileDTO {
        private String companyName;
        private String industry;
        private String website;
        private String location;
        private String description;
        private String instagramHandle;
        private String companySize;
        private String logoUrl;

        public BrandProfileDTO() {}

        public String getCompanyName() { return companyName; }
        public void setCompanyName(String companyName) { this.companyName = companyName; }

        public String getIndustry() { return industry; }
        public void setIndustry(String industry) { this.industry = industry; }

        public String getWebsite() { return website; }
        public void setWebsite(String website) { this.website = website; }

        public String getLocation() { return location; }
        public void setLocation(String location) { this.location = location; }

        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }

        public String getInstagramHandle() { return instagramHandle; }
        public void setInstagramHandle(String instagramHandle) { this.instagramHandle = instagramHandle; }

        public String getCompanySize() { return companySize; }
        public void setCompanySize(String companySize) { this.companySize = companySize; }

        public String getLogoUrl() { return logoUrl; }
        public void setLogoUrl(String logoUrl) { this.logoUrl = logoUrl; }
    }
}