# AWS SBG Event Management Platform

A robust, simple, and clean Spring Boot application built as an MVP for managing events and student registrations. 

## Features
- **Student Interface:** View upcoming events and register easily without logging in.
- **Admin Dashboard:** Create, update, delete events, and view registered students.
- **RESTful API:** Clean JSON API for all frontend-backend communication.
- **Validation:** Automatic validation for input data (email format, required fields, etc.).
- **Capacity Management:** Prevents over-booking when an event reaches `maxSeats`.
- **Duplicate Prevention:** Prevents the same email from registering twice for the same event.

## Tech Stack
- **Backend:** Java 17, Spring Boot 3
- **Database:** MySQL
- **Data Access:** Spring Data JPA / Hibernate
- **Frontend:** Vanilla HTML, CSS, JavaScript (Fetch API)
- **Build Tool:** Maven

## Getting Started

### Prerequisites
- JDK 17
- Maven
- MySQL Server

### Database Setup
1. Open MySQL and create the database:
   ```sql
   CREATE DATABASE aws_sbg_events;
   ```
2. The application is configured to connect to MySQL on localhost:3306.

### Running the Application
Set your MySQL root password using environment variables, or update `src/main/resources/application.properties`.

Run via Maven:
```bash
mvn spring-boot:run
```

### Accessing the Application
- **Student View:** http://localhost:8080/
- **Admin View:** http://localhost:8080/admin.html

## API Endpoints
- `GET /api/events` - List all events
- `GET /api/events/{id}` - Get event by ID
- `POST /api/events` - Create an event
- `PUT /api/events/{id}` - Update an event
- `DELETE /api/events/{id}` - Delete an event
- `POST /api/events/{id}/registrations` - Register for an event
- `GET /api/events/{id}/registrations` - Get all registrations for an event
