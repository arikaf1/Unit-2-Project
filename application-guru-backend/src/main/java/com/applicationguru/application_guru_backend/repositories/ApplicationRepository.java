package com.applicationguru.application_guru_backend.repositories;

import com.applicationguru.application_guru_backend.models.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
// JPA repository for CRUD operations on Application

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
}

