# Interview Preparation Guide

This document contains key concepts and potential interview questions regarding this project's architecture and implementation.

## 1. Why Spring Boot?
Spring Boot was chosen because it simplifies the setup and development of Spring applications. It provides auto-configuration, embedded servers (like Tomcat), and starter dependencies (like `spring-boot-starter-web` and `spring-boot-starter-data-jpa`) which allow us to build a robust API quickly without dealing with complex XML configurations.

## 2. What is the architecture of this application?
The application uses a standard **3-Tier Architecture**:
1. **Controller Layer (`@RestController`)**: Handles HTTP requests, routes them to the correct service, and returns HTTP responses (JSON).
2. **Service Layer (`@Service`)**: Contains the core business logic. It receives data from the controller, processes it (like checking if an event is full), and communicates with the repository.
3. **Repository Layer (`@Repository`)**: Communicates with the MySQL database using Spring Data JPA.

## 3. How does the frontend communicate with the backend?
The frontend is built using pure HTML, CSS, and vanilla JavaScript. It uses the modern `fetch()` API to make asynchronous HTTP requests (GET, POST, PUT, DELETE) to the Spring Boot REST endpoints. The backend responds with JSON data, which the JavaScript parses and dynamically renders onto the webpage using DOM manipulation.

## 4. How did you handle data validation?
I used `spring-boot-starter-validation` (Jakarta Validation). 
- In the Entity classes (like `Registration.java`), I added annotations such as `@NotBlank`, `@Email`, and `@NotNull`.
- In the Controller, I added the `@Valid` annotation to the `@RequestBody`. 
- If validation fails, a `MethodArgumentNotValidException` is thrown, which is globally caught by the `GlobalExceptionHandler` using `@ControllerAdvice`. The handler formats the errors into a clean JSON response for the frontend.

## 5. How did you implement the "Max Seats" logic?
In the `RegistrationService.java`, before saving a new registration, I query the database for the current count of registrations for that specific event using `registrationRepository.countByEventId(eventId)`. If the count is greater than or equal to the event's `maxSeats`, I throw a `RuntimeException("Event is full")`, which is then sent to the frontend as a `400 Bad Request`.

## 6. What is Dependency Injection (DI) and how is it used here?
Dependency Injection is a design pattern where an object's dependencies are provided to it rather than the object creating them itself. In this project, I used **Constructor Injection**. For example, in `EventController`, the `EventService` is passed through the constructor. Spring's Inversion of Control (IoC) container automatically creates the `EventService` instance and injects it into the `EventController`.

## 7. How does Spring Data JPA work?
Spring Data JPA provides a repository abstraction over JPA (Java Persistence API). By simply creating an interface that extends `JpaRepository<Entity, ID>`, Spring automatically provides implementations for standard CRUD operations like `save()`, `findAll()`, and `findById()`. I also defined custom query methods like `existsByEmailAndEventId()` simply by naming the method according to Spring Data's naming conventions, and Spring automatically generated the SQL query under the hood.

## 8. Why didn't you use React or Angular?
For an MVP with a tight deadline, vanilla JavaScript provides a fast, lightweight, and dependency-free way to build a functional UI. It avoids the setup overhead and build steps required by large frameworks, while still allowing for a dynamic, single-page application feel using the Fetch API and DOM manipulation.
