package com.applicationguru.application_guru_backend;

import com.applicationguru.application_guru_backend.models.JobListing;
import com.applicationguru.application_guru_backend.repositories.JobListingRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class ApplicationGuruBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(ApplicationGuruBackendApplication.class, args);
	}
	// Seeds starter job listings into MySQL if the table is empty
	@Bean
	CommandLineRunner seedDatabase(JobListingRepository jobListingRepository) {
		return args -> {
			if (jobListingRepository.count() == 0) {
				jobListingRepository.save(new JobListing(
						"Software Engineer",
						"TechCorp",
						"$120,000 / year",
						"40 hours/week (Hybrid)",
						"3 Rounds (1 Phone, 1 Technical, 1 Manager)",
						"4.2/5 - 'Great work-life balance, slow promotion tracks.'"
				));
				jobListingRepository.save(new JobListing(
						"UX/UI Designer",
						"CreativeFlow Studio",
						"$85,000 / year",
						"35 hours/week (Fully Remote)",
						"2 Rounds (Portfolio review & Design challenge)",
						"4.5/5 - 'Incredible design culture, fast-paced environment.'"
				));
				jobListingRepository.save(new JobListing(
						"Data Analyst",
						"FinMetrics Inc",
						"$100,000 / year",
						"Flexible hours (Core hours 10am - 3pm)",
						"2 Rounds (SQL assessment & Panel talk)",
						"4.1/5 - 'Very collaborative data team, high expectations.'"
				));
			}
		};
	}
}
