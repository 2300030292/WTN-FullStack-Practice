# Capstone Security & Event-Driven Stubs

## 1. Spring Security + JWT (API Gateway / Student Service)
- Roles: `ROLE_ADMIN`, `ROLE_FACULTY`, `ROLE_STUDENT`
- Header: `Authorization: Bearer <jwt_token>`
- Route Access Rules:
  - `POST /api/auth/login` -> Public
  - `GET /api/students/**` -> `ADMIN`, `FACULTY`, `STUDENT`
  - `POST /api/students/**`, `PUT /api/students/**`, `DELETE /api/students/**` -> `ADMIN`
  - `POST /api/marks/**`, `PUT /api/marks/**` -> `ADMIN`, `FACULTY`
- Expected Responses: `401 Unauthorized` (missing/invalid token), `403 Forbidden` (insufficient role).

## 2. Apache Kafka (`student-events`)
- Producer (`student-service`): Publishes `StudentRegisteredEvent` on `POST /api/students`.
  - Payload: `{ "studentId": 101, "studentName": "Aarav Rao", "department": "CSE", "email": "aarav.rao@wipro.com" }`
- Consumer (`marks-service`): Listens to `student-events` topic (`groupId = "marks-group"`) and initializes a default marks record.
- Resilience4J Fallback: Return cached/default course details when `course-service` is down (`CLOSED` -> `OPEN` -> `HALF_OPEN`).
