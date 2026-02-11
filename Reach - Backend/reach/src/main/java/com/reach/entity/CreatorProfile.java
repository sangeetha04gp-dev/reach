package com.reach.entity;

import com.reach.entity.enums.Niche;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.List;

@Entity
@Table(name = "creator_profiles")
public class CreatorProfile {

    @Id
    private Long id; // This will match the User ID exactly

    @OneToOne
    @MapsId
    @JoinColumn(name = "user_id")
    private User user;

    @Enumerated(EnumType.STRING)
    private Niche niche;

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

    private String profilePictureUrl;

    // Pricing fields using BigDecimal for financial accuracy
    private BigDecimal pricePerPost;
    private BigDecimal pricePerReel;
    private BigDecimal pricePerStory;

    private String currency; // e.g. "USD", "INR"

    // Stores the 2-3 links to reels/posts in a separate helper table
    @ElementCollection
    @CollectionTable(name = "creator_portfolio_links", joinColumns = @JoinColumn(name = "creator_id"))
    @Column(name = "link_url")
    private List<String> portfolioLinks;

    // No-arg constructor required by JPA
    public CreatorProfile() {}

    // All-args constructor
    public CreatorProfile(Long id,
                          User user,
                          Niche niche,
                          String firstName,
                          String lastName,
                          String bio,
                          String address,
                          String city,
                          String state,
                          String country,
                          String pincode,
                          String phoneNumber,
                          String phoneExtension,
                          String instagramHandle,
                          String youtubeChannelName,
                          String profilePictureUrl,
                          BigDecimal pricePerPost,
                          BigDecimal pricePerReel,
                          BigDecimal pricePerStory,
                          String currency,
                          List<String> portfolioLinks) {
        this.id = id;
        this.user = user;
        this.niche = niche;
        this.firstName = firstName;
        this.lastName = lastName;
        this.bio = bio;
        this.address = address;
        this.city = city;
        this.state = state;
        this.country = country;
        this.pincode = pincode;
        this.phoneNumber = phoneNumber;
        this.phoneExtension = phoneExtension;
        this.instagramHandle = instagramHandle;
        this.youtubeChannelName = youtubeChannelName;
        this.profilePictureUrl = profilePictureUrl;
        this.pricePerPost = pricePerPost;
        this.pricePerReel = pricePerReel;
        this.pricePerStory = pricePerStory;
        this.currency = currency;
        this.portfolioLinks = portfolioLinks;
    }

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Niche getNiche() { return niche; }
    public void setNiche(Niche niche) { this.niche = niche; }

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

    public String getProfilePictureUrl() { return profilePictureUrl; }
    public void setProfilePictureUrl(String profilePictureUrl) { this.profilePictureUrl = profilePictureUrl; }

    public BigDecimal getPricePerPost() { return pricePerPost; }
    public void setPricePerPost(BigDecimal pricePerPost) { this.pricePerPost = pricePerPost; }

    public BigDecimal getPricePerReel() { return pricePerReel; }
    public void setPricePerReel(BigDecimal pricePerReel) { this.pricePerReel = pricePerReel; }

    public BigDecimal getPricePerStory() { return pricePerStory; }
    public void setPricePerStory(BigDecimal pricePerStory) { this.pricePerStory = pricePerStory; }

    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }

    public List<String> getPortfolioLinks() { return portfolioLinks; }
    public void setPortfolioLinks(List<String> portfolioLinks) { this.portfolioLinks = portfolioLinks; }
}