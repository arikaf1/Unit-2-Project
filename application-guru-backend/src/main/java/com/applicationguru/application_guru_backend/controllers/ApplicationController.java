package com.applicationguru.application_guru_backend.controllers;

import com.applicationguru.application_guru_backend.models.Application;
import com.applicationguru.application_guru_backend.repositories.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
// REST controller exposing /api/applications CRUD endpoints

    @RestController
    @RequestMapping("/api/applications")
    @CrossOrigin(origins = "http://localhost:5173")
    public class ApplicationController {

        @Autowired
        private ApplicationRepository applicationRepository;

        @GetMapping
        public List<Application> getAllApplications() {
            return applicationRepository.findAll();
        }

        @PostMapping
        public Application createApplication(@RequestBody Application application) {
            return applicationRepository.save(application);
        }

        @PutMapping("/{id}")
        public ResponseEntity<Application> updateApplication(@PathVariable Long id, @RequestBody Application updated) {
            return applicationRepository.findById(id)
                    .map(existing -> {
                        existing.setTitle(updated.getTitle());
                        existing.setCompany(updated.getCompany());
                        existing.setStatus(updated.getStatus());
                        existing.setDateApplied(updated.getDateApplied());
                        existing.setInterviewDate(updated.getInterviewDate());
                        existing.setNotes(updated.getNotes());
                        return ResponseEntity.ok(applicationRepository.save(existing));
                    })
                    .orElse(ResponseEntity.notFound().build());
        }

        @DeleteMapping("/{id}")
        public ResponseEntity<Void> deleteApplication(@PathVariable Long id) {
            if (!applicationRepository.existsById(id)) {
                return ResponseEntity.notFound().build();
            }
            applicationRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
    }
