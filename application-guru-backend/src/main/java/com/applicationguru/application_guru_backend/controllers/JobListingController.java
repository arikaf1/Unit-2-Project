package com.applicationguru.application_guru_backend.controllers;

import com.applicationguru.application_guru_backend.models.JobListing;
import com.applicationguru.application_guru_backend.repositories.JobListingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
// REST controller exposing /api/jobs CRUD endpoints

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "http://localhost:5173")
public class JobListingController {

    @Autowired
    private JobListingRepository jobListingRepository;

    @GetMapping
    public List<JobListing> getAllJobs() {
        return jobListingRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<JobListing> getJobById(@PathVariable Long id) {
        return jobListingRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public JobListing createJob(@RequestBody JobListing jobListing) {
        return jobListingRepository.save(jobListing);
    }

    @PutMapping("/{id}")
    public ResponseEntity<JobListing> updateJob(@PathVariable Long id, @RequestBody JobListing updatedJob) {
        return jobListingRepository.findById(id)
                .map(existingJob -> {
                    existingJob.setTitle(updatedJob.getTitle());
                    existingJob.setCompany(updatedJob.getCompany());
                    existingJob.setPay(updatedJob.getPay());
                    existingJob.setHours(updatedJob.getHours());
                    existingJob.setInterview(updatedJob.getInterview());
                    existingJob.setReview(updatedJob.getReview());
                    return ResponseEntity.ok(jobListingRepository.save(existingJob));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJob(@PathVariable Long id) {
        if (!jobListingRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        jobListingRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
