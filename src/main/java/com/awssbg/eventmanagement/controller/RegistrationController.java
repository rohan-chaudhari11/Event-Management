package com.awssbg.eventmanagement.controller;

import com.awssbg.eventmanagement.entity.Registration;
import com.awssbg.eventmanagement.service.RegistrationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/events/{eventId}/registrations")
public class RegistrationController {

    private final RegistrationService registrationService;

    public RegistrationController(RegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    @PostMapping
    public ResponseEntity<?> register(@PathVariable Long eventId, @Valid @RequestBody Registration registration) {
        try {
            Registration savedRegistration = registrationService.registerStudent(eventId, registration);
            return ResponseEntity.ok(savedRegistration);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<?> getRegistrations(@PathVariable Long eventId) {
        try {
            List<Registration> registrations = registrationService.getRegistrationsByEvent(eventId);
            return ResponseEntity.ok(registrations);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
