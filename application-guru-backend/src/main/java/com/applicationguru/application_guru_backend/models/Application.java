package com.applicationguru.application_guru_backend.models;

import jakarta.persistence.*;
// Represents a tracked job application linked to a JobListing

@Entity
@Table(name = "applications")
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String company;
    private String status;
    private String dateApplied;
    private String interviewDate;
    private String notes;

    @ManyToOne
    @JoinColumn(name = "job_listing_id", nullable = true)
    private JobListing jobListing;

    public Application() {}

    public Application(String title, String company, String status, String dateApplied, JobListing jobListing) {
        this.title = title;
        this.company = company;
        this.status = status;
        this.dateApplied = dateApplied;
        this.jobListing = jobListing;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCompany() { return company; }
    public void setCompany(String company) { this.company = company; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getDateApplied() { return dateApplied; }
    public void setDateApplied(String dateApplied) { this.dateApplied = dateApplied; }

    public String getInterviewDate() { return interviewDate; }
    public void setInterviewDate(String interviewDate) { this.interviewDate = interviewDate; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public JobListing getJobListing() { return jobListing; }
    public void setJobListing(JobListing jobListing) { this.jobListing = jobListing; }
}

