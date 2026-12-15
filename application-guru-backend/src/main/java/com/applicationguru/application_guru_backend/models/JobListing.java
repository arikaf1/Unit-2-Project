package com.applicationguru.application_guru_backend.models;

import jakarta.persistence.*;
// Represents a transparent job listing stored in the MySQL database

@Entity
@Table(name = "job_listings")
public class JobListing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String company;

    private String pay;
    private String hours;
    private String interview;

    @Column(columnDefinition = "TEXT")
    private String review;

    public JobListing() {}

    public JobListing(String title, String company, String pay, String hours, String interview, String review) {
        this.title = title;
        this.company = company;
        this.pay = pay;
        this.hours = hours;
        this.interview = interview;
        this.review = review;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCompany() { return company; }
    public void setCompany(String company) { this.company = company; }

    public String getPay() { return pay; }
    public void setPay(String pay) { this.pay = pay; }

    public String getHours() { return hours; }
    public void setHours(String hours) { this.hours = hours; }

    public String getInterview() { return interview; }
    public void setInterview(String interview) { this.interview = interview; }

    public String getReview() { return review; }
    public void setReview(String review) { this.review = review; }
}
