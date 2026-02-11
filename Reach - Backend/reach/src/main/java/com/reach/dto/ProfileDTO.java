package com.reach.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.DecimalMin;
import java.math.BigDecimal;
import java.util.List;

public class ProfileDTO {

    public static class CreatorUpdate {
        @NotBlank(message = "First name is required")
        private String firstName;
        
        @NotBlank(message = "Last name is required")
        private String lastName;

        @NotBlank(message = "Bio is required")
        private String bio;

        @NotBlank(message = "Address is required")
        private String address;

        @NotBlank(message = "City is required")
        private String city;

        @NotBlank(message = "State is required")
        private String state;

        @NotBlank(message = "Country is required")
        private String country;

        @NotBlank(message = "Pincode is required")
        private String pincode;

        @NotBlank(message = "Phone number is required")
        private String phoneNumber;

        private String phoneExtension;

        @NotBlank(message = "Instagram handle is required")
        private String instagramHandle;
        
        private String youtubeChannelName;
        
        @NotBlank(message = "Niche is required")
        private String niche; 
        
        @NotNull(message = "Post price is required")
        @DecimalMin(value = "0.0", message = "Price cannot be negative")
        private BigDecimal pricePerPost;

        @NotNull(message = "Reel price is required")
        @DecimalMin(value = "0.0", message = "Price cannot be negative")
        private BigDecimal pricePerReel;

        @NotNull(message = "Story price is required")
        @DecimalMin(value = "0.0", message = "Price cannot be negative")
        private BigDecimal pricePerStory;
        
        // Portfolio & Picture
        @com.fasterxml.jackson.annotation.JsonFormat(with = com.fasterxml.jackson.annotation.JsonFormat.Feature.ACCEPT_SINGLE_VALUE_AS_ARRAY)
        private List<String> portfolioLinks;
        private String profilePictureUrl;
        
        @NotBlank(message = "Currency is required")
        private String currency;

        public CreatorUpdate() {}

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

    public static class BrandUpdate {
        @NotBlank(message = "Company name is required")
        private String companyName;

        @NotBlank(message = "Industry is required")
        private String industry;

        @NotBlank(message = "Website is required")
        private String website;

        @NotBlank(message = "Location is required")
        private String location;

        @NotBlank(message = "Description is required")
        private String description;

        private String instagramHandle;
        private String companySize;
        private String logoUrl;

        public BrandUpdate() {}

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