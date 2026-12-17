# Capstone Project — Student & Course Management System

## Architecture Overview
- **Backend:** Spring Boot Microservices (`api-gateway`, `student-service`, `course-service`, `eureka-server`)
- **Frontend:** React (Vite) / Angular SPA consuming REST APIs via Axios / `HttpClient`
- **Node Utility:** Local file/stream logging and health endpoint
- **Features:**
  - Full CRUD for Students & Courses
  - Protected routes and authentication context
  - Form validation (Template-driven & Reactive)
  - Material UI / responsive dashboard table

## Folder Structure
- `src/` — Capstone architecture config, API contract, and integration notes
- `screenshots/` — Add UI and API verification screenshots here
- `README.md` — Project overview and run instructions

## Running Locally
1. Start Eureka Server and backend microservices (`8081` / gateway).
2. Run the frontend client (`npm install && npm run dev`).
3. Verify CRUD flows and save screenshots under `screenshots/`.

## Verification Screenshots
- **Spring Cloud Eureka Dashboard:** ![Spring Cloud Eureka](./screenshots/spring_cloud.png)
- **Postman API Verification:** ![Postman API](./screenshots/post_man.png)
- **Angular Dashboard UI:** ![Angular UI](./screenshots/angular.png)
- **Frontend / Localhost View:** ![Localhost View](./screenshots/local_host.png)
