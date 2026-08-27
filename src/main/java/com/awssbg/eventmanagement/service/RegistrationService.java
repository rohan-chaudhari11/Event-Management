package com.awssbg.eventmanagement.service;

import com.awssbg.eventmanagement.entity.Event;
import com.awssbg.eventmanagement.entity.Registration;
import com.awssbg.eventmanagement.repository.RegistrationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RegistrationService {

    private final RegistrationRepository registrationRepository;
    private final EventService eventService;

    public RegistrationService(RegistrationRepository registrationRepository, EventService eventService) {
        this.registrationRepository = registrationRepository;
        this.eventService = eventService;
    }

    public Registration registerStudent(Long eventId, Registration registration) {
        Event event = eventService.getEventById(eventId);

        long currentRegistrations = registrationRepository.countByEventId(eventId);
        if (currentRegistrations >= event.getMaxSeats()) {
            throw new RuntimeException("Event is full");
        }

        if (registrationRepository.existsByEmailAndEventId(registration.getEmail(), eventId)) {
            throw new RuntimeException("Email already registered for this event");
        }

        registration.setEvent(event);
        return registrationRepository.save(registration);
    }

    public List<Registration> getRegistrationsByEvent(Long eventId) {
        // Validate event exists
        eventService.getEventById(eventId);
        return registrationRepository.findByEventId(eventId);
    }
}
