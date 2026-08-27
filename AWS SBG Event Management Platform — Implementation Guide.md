# AWS SBG Event Management Platform

## 1. Project Overview

### Project Name

**AWS SBG Event Management Platform**

### Purpose

A web application that provides students with a centralized platform to discover technical events and workshops, view event details, and register for events.

Administrators can create, update, delete, and manage events and view student registrations.

### Problem

Technical workshops and student events are often promoted through multiple channels such as WhatsApp groups, Instagram, posters, and college groups. Students may miss important information or have difficulty finding and registering for events.

### Solution

Build a centralized web platform where:

- Students can discover upcoming events.
- Students can view complete event information.
- Students can register for events.
- Administrators can manage events.
- Administrators can view registrations.

---

# 2. Technology Stack

## Frontend

- HTML
- CSS
- JavaScript

## Backend

- Java
- Spring Boot
- Spring Web
- Spring Data JPA

## Database

- MySQL

## Development Tools

- IntelliJ IDEA / VS Code
- MySQL Workbench
- Postman
- Git
- GitHub

---

# 3. High-Level Architecture

```text
                    ┌─────────────────────┐
                    │      Student        │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   HTML/CSS/JS UI    │
                    └──────────┬──────────┘
                               │
                         HTTP Requests
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Spring Boot API   │
                    └──────────┬──────────┘
                               │
                 ┌─────────────┼─────────────┐
                 ▼             ▼             ▼
          ┌───────────┐ ┌────────────┐ ┌────────────┐
          │ Controller│ │  Service   │ │ Repository │
          └───────────┘ └────────────┘ └─────┬──────┘
                                             │
                                             ▼
                                      ┌─────────────┐
                                      │    MySQL    │
                                      └─────────────┘
```

---

# 4. MVP Features

The first version should contain only the features required for a functional demonstration.

## Student Features

### 4.1 View Events

Students can see:

- Event title
- Description
- Date
- Time
- Venue
- Speaker
- Available seats
- Registration status

### 4.2 Event Details

Students can click an event to view complete information.

### 4.3 Event Registration

Students provide:

- Name
- Email
- College
- Phone number

The registration is stored in MySQL.

---

# 5. Admin Features

Admin functionality should provide:

### 5.1 Create Event

Admin can create:

- Title
- Description
- Date
- Time
- Venue
- Speaker
- Maximum seats

### 5.2 Update Event

Admin can modify event information.

### 5.3 Delete Event

Admin can remove an event.

### 5.4 View Registrations

Admin can see students registered for an event.

---

# 6. Database Design

Create a MySQL database:

```sql
CREATE DATABASE aws_sbg_events;
```

Use two primary tables.

## Events

```text
events
--------------------------------
id
title
description
date
time
venue
speaker
max_seats
```

## Registrations

```text
registrations
--------------------------------
id
student_name
email
college
phone
event_id
```

Relationship:

```text
EVENT
  │
  │ 1
  │
  │
  │ many
  ▼
REGISTRATION
```

One event can have many registrations.

---

# 7. Spring Boot Project Setup

Create a Spring Boot project using Spring Initializr.

Recommended configuration:

```text
Project: Maven

Language: Java

Spring Boot: Current stable version

Group:
com.awssbg

Artifact:
event-management

Name:
aws-sbg-event-management

Packaging:
Jar

Java:
17 or newer
```

Add dependencies:

```text
Spring Web
Spring Data JPA
MySQL Driver
Validation
```

Optional later:

```text
Spring Security
```

Do NOT add authentication initially unless the core application is already working.

---

# 8. Project Structure

Use the following structure:

```text
src
└── main
    ├── java
    │   └── com.awssbg.eventmanagement
    │       ├── controller
    │       │   ├── EventController.java
    │       │   └── RegistrationController.java
    │       │
    │       ├── service
    │       │   ├── EventService.java
    │       │   └── RegistrationService.java
    │       │
    │       ├── repository
    │       │   ├── EventRepository.java
    │       │   └── RegistrationRepository.java
    │       │
    │       ├── entity
    │       │   ├── Event.java
    │       │   └── Registration.java
    │       │
    │       └── EventManagementApplication.java
    │
    └── resources
        ├── static
        │   ├── index.html
        │   ├── events.html
        │   ├── register.html
        │   ├── admin.html
        │   ├── style.css
        │   └── script.js
        │
        └── application.properties
```

---

# 9. Entity Layer

## Event Entity

The `Event` class represents an event in the database.

Important fields:

```text
id
title
description
date
time
venue
speaker
maxSeats
```

Use JPA annotations:

```java
@Entity
@Table(name = "events")
```

The primary key should use:

```java
@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
```

---

# 10. Registration Entity

The `Registration` class represents a student's registration.

Fields:

```text
id
studentName
email
college
phone
event
```

The event relationship can be represented using:

```java
@ManyToOne
@JoinColumn(name = "event_id")
private Event event;
```

This creates the relationship:

```text
Registration → Event
```

---

# 11. Repository Layer

Create:

```java
public interface EventRepository
        extends JpaRepository<Event, Long> {
}
```

And:

```java
public interface RegistrationRepository
        extends JpaRepository<Registration, Long> {
}
```

`JpaRepository` provides common operations such as:

```text
save()
findAll()
findById()
deleteById()
```

Therefore, you don't need to manually write SQL for basic CRUD operations.

---

# 12. Service Layer

The service layer contains application/business logic.

## EventService

Responsibilities:

```text
getAllEvents()
getEventById()
createEvent()
updateEvent()
deleteEvent()
```

Example flow:

```text
Controller
    ↓
EventService
    ↓
EventRepository
    ↓
MySQL
```

## RegistrationService

Responsibilities:

```text
registerStudent()
getRegistrations()
getRegistrationsByEvent()
```

---

# 13. Controller Layer

The controller exposes REST APIs.

## Event APIs

### Get all events

```http
GET /api/events
```

### Get one event

```http
GET /api/events/{id}
```

### Create event

```http
POST /api/events
```

### Update event

```http
PUT /api/events/{id}
```

### Delete event

```http
DELETE /api/events/{id}
```

---

# 14. Registration APIs

### Register student

```http
POST /api/registrations
```

Example request:

```json
{
  "studentName": "Rahul Sharma",
  "email": "rahul@example.com",
  "college": "JSPM RSCOE",
  "phone": "9876543210",
  "eventId": 1
}
```

### Get registrations

```http
GET /api/registrations
```

### Get registrations for an event

```http
GET /api/registrations/event/{eventId}
```

---

# 15. Database Configuration

Configure MySQL in:

```text
application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/aws_sbg_events
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect
```

Do not upload your actual database password to GitHub.

Use environment variables before deployment.

---

# 16. Frontend

The frontend can be kept simple and professional.

## Home Page

Display:

```text
AWS Student Builder Group
Technical Events & Workshops

[Explore Events]
```

Then show featured upcoming events.

---

# 17. Events Page

Display event cards:

```text
┌───────────────────────────────┐
│ Java Spring Boot Workshop     │
│                               │
│ 📅 30 August 2026             │
│ 🕐 10:00 AM                   │
│ 📍 JSPM RSCOE                 │
│ 🎤 AWS SBG                    │
│                               │
│ [View Details]                │
└───────────────────────────────┘
```

Use JavaScript to retrieve events:

```javascript
fetch("/api/events")
```

Convert the response into event cards dynamically.

---

# 18. Registration Page

Form:

```text
Name
Email
College
Phone

[Register]
```

JavaScript sends the data:

```javascript
fetch("/api/registrations", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
});
```

---

# 19. Admin Page

Create a simple dashboard:

```text
Admin Dashboard

--------------------------------------

Total Events       Total Registrations

     5                     128

--------------------------------------

[+ Create Event]

Event List

Event                 Actions

Spring Boot Workshop  Edit | Delete
AI Workshop            Edit | Delete
Cloud Workshop        Edit | Delete
```

Do not spend too much time making the admin dashboard visually complex.

Functionality is more important.

---

# 20. Validation

Add basic validation.

Examples:

```text
Name → required
Email → valid email format
Phone → valid length
Event title → required
Event date → required
Maximum seats → greater than 0
```

Spring Boot Validation can be used for backend validation.

The frontend should also perform basic validation.

---

# 21. Error Handling

The API should return appropriate responses.

Examples:

```text
200 OK
201 CREATED
400 BAD REQUEST
404 NOT FOUND
500 INTERNAL SERVER ERROR
```

Example:

If an event doesn't exist:

```json
{
  "message": "Event not found"
}
```

---

# 22. Testing With Postman

Before connecting the frontend, test the backend independently.

## Test 1

```http
GET /api/events
```

Expected:

```text
200 OK
```

## Test 2

```http
POST /api/events
```

Create an event.

## Test 3

```http
GET /api/events/1
```

Check the created event.

## Test 4

```http
POST /api/registrations
```

Register a student.

## Test 5

Check MySQL.

The registration should appear in the database.

---

# 23. Complete Application Flow

## Creating an Event

```text
Admin
 ↓
Admin Dashboard
 ↓
Create Event Form
 ↓
POST /api/events
 ↓
EventController
 ↓
EventService
 ↓
EventRepository
 ↓
MySQL
```

## Registering for an Event

```text
Student
 ↓
Event Page
 ↓
Registration Form
 ↓
POST /api/registrations
 ↓
RegistrationController
 ↓
RegistrationService
 ↓
RegistrationRepository
 ↓
MySQL
```

---

# 24. Development Order

Do NOT build everything simultaneously.

Follow this order.

## Phase 1 — Backend Setup

- [ ] Create Spring Boot project
- [ ] Configure Maven dependencies
- [ ] Configure MySQL
- [ ] Run Spring Boot application
- [ ] Confirm database connection

## Phase 2 — Event Backend

- [ ] Create Event entity
- [ ] Create EventRepository
- [ ] Create EventService
- [ ] Create EventController
- [ ] Implement CRUD APIs
- [ ] Test using Postman

## Phase 3 — Registration Backend

- [ ] Create Registration entity
- [ ] Create relationship with Event
- [ ] Create RegistrationRepository
- [ ] Create RegistrationService
- [ ] Create RegistrationController
- [ ] Test registration API

## Phase 4 — Frontend

- [ ] Create homepage
- [ ] Create event listing
- [ ] Create event details
- [ ] Create registration form
- [ ] Connect frontend to APIs

## Phase 5 — Admin

- [ ] Create admin page
- [ ] Add event
- [ ] Edit event
- [ ] Delete event
- [ ] View registrations

## Phase 6 — Polish

- [ ] Improve UI
- [ ] Add validation
- [ ] Handle errors
- [ ] Test complete workflow
- [ ] Add responsive design

## Phase 7 — Submission

- [ ] GitHub repository
- [ ] README
- [ ] Screenshots
- [ ] Demo video
- [ ] Live deployment if possible
- [ ] Prepare interview answers

---

# 25. GitHub README Structure

Your README should contain:

```text
# AWS SBG Event Management Platform

## Problem

Explain the problem.

## Solution

Explain your web application.

## Features

- Event discovery
- Event details
- Student registration
- Event management
- Registration management

## Tech Stack

Java
Spring Boot
MySQL
HTML
CSS
JavaScript

## Architecture

Explain frontend → backend → database.

## API Endpoints

List the important APIs.

## Screenshots

Add screenshots.

## How to Run

Explain setup.

## Future Improvements

Mention:

- Authentication
- AWS deployment
- Email notifications
- Event reminders
- Analytics
- QR-based attendance

## Author

Your name
```

---

# 26. Possible Future AWS Integration

The project is primarily a Web Development submission.

However, because the organization is AWS SBG, you can mention how the project could evolve.

Possible architecture:

```text
                  Internet
                     │
                     ▼
              AWS Deployment
                     │
          ┌──────────┴──────────┐
          │                     │
       Frontend              Backend
          │                     │
          │                Spring Boot
          │                     │
          │                     ▼
          │                 Database
          │
          ▼
        S3 / CDN
```

Potential future AWS services:

```text
Amazon S3
Amazon EC2
Amazon RDS
AWS CloudFront
AWS IAM
```

You do NOT need to implement all of these for the recruitment task.

---

# 27. Interview Questions You Should Prepare

### General

1. What problem does your project solve?
2. Why did you choose this problem?
3. Why did you choose Java Spring Boot?
4. Why did you use MySQL?
5. What did you personally implement?

### Spring Boot

6. What is Spring Boot?
7. What is a REST API?
8. What is `@RestController`?
9. What is `@Service`?
10. What is `@Repository`?
11. What is JPA?
12. What is Hibernate?
13. What is dependency injection?

### Database

14. How are events stored?
15. How are registrations related to events?
16. Why did you use `@ManyToOne`?
17. What happens when a student registers?

### Frontend

18. How does JavaScript communicate with Spring Boot?
19. What is `fetch()`?
20. How do you handle API errors?

### Project

21. What was the hardest part?
22. What bug did you encounter?
23. What would you improve?
24. What happens if two students register for the last available seat?
25. How would you deploy this application?

---

# 28. Important Rule For This Recruitment

AI tools are allowed, but **you must understand the implementation**.

Therefore:

Do NOT copy a complete Spring Boot project and memorize it.

Instead, understand this flow:

```text
Frontend
   ↓
HTTP Request
   ↓
Controller
   ↓
Service
   ↓
Repository
   ↓
JPA/Hibernate
   ↓
MySQL
```

If you understand this flow, you will be able to explain most of your project during the interview.

---

# 29. MVP Definition

Your project is considered complete when this works:

```text
Admin creates event
        ↓
Event stored in MySQL
        ↓
Student opens website
        ↓
Student sees event
        ↓
Student opens event
        ↓
Student registers
        ↓
Registration stored in MySQL
        ↓
Admin sees registration
```

**Stop adding features once this complete flow works.**

Polish the UI, test the application, document it, and prepare for the interview.

---

# 30. Final Goal

The objective is NOT:

> Build the most advanced application.

The objective is:

> **Build a working web application, understand every major part of it, and demonstrate that you can learn and build independently.**

A small Spring Boot application that you can confidently explain is a stronger AWS SBG submission than a large AI-generated application that you don't understand.