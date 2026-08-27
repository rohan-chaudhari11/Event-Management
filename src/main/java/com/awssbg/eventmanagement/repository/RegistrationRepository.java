package com.awssbg.eventmanagement.repository;

import com.awssbg.eventmanagement.entity.Registration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RegistrationRepository extends JpaRepository<Registration, Long> {
    List<Registration> findByEventId(Long eventId);
    long countByEventId(Long eventId);
    boolean existsByEmailAndEventId(String email, Long eventId);
}
