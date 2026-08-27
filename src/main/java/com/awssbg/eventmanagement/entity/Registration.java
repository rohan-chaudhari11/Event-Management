package com.awssbg.eventmanagement.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "registrations")
public class Registration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Student name is required")
    private String studentName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "College is required")
    private String college;

    @NotBlank(message = "Phone is required")
    private String phone;

    @ManyToOne
    @JoinColumn(name = "event_id")
    private Event event;

    public Registration() {
    }

    public Registration(String studentName, String email, String college, String phone, Event event) {
        this.studentName = studentName;
        this.email = email;
        this.college = college;
        this.phone = phone;
        this.event = event;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getCollege() { return college; }
    public void setCollege(String college) { this.college = college; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public Event getEvent() { return event; }
    public void setEvent(Event event) { this.event = event; }
}
