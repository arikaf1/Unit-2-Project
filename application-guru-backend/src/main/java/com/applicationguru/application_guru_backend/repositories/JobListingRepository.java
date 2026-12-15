package com.applicationguru.application_guru_backend.repositories;

import com.applicationguru.application_guru_backend.models.JobListing;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface JobListingRepository extends JpaRepository<JobListing, Long> {
}

