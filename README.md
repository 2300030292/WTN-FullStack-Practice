# WTN Full-Stack Practice (WTN-FullStack-Practice)

Hands-on lab exercises and capstone work following the Wipro TalentNext full-stack roadmap across backend microservices, React, Node.js, TypeScript, Angular, and the Capstone Projects.

## Track Overview
- **Backend & Microservices:** Day-01 through Day-07-12-Microservices
- **React JS & Spring Boot Integration:** Day-15 through Day-20-React-Router-Context, Day-22-React-SpringBoot-CRUD
- **Node.js & TypeScript:** Day-21-Node-Basics, Day-24-TypeScript
- **Angular:** Day-25-Angular-CLI, Day-26-Angular-Directives-Pipes, Day-27-Angular-Services-DI, Day-28-Angular-Routing-HttpClient, Day-29-Angular-Forms, Day-30-33-Angular-Material
- **Capstone Project:** `Capstone-Project` (`src/`, `screenshots/`, `README.md`)
- **Capstone Agriculture Marketplace:** `Capstone-Agriculture-Marketplace` (`backend/`, `screenshots/`, `README.md`)

---

## Capstone Agriculture Marketplace Platform (#17)

Full-stack microservices platform designed to connect farmers, buyers, and admins with a catalog of agricultural produce, secure authentication, and event-driven inventory updates.

**Student:** Kalyanam Narendra (`2300030292`)  
**Track:** Wipro TalentNext Full-Stack Capstone (Batch 1, S Sandeepkumar)  
**Target Deadline:** December 29, 2026

### Microservices Architecture
| Service / Component | Port / Topic | Responsibility |
| :--- | :--- | :--- |
| **Discovery Server (Netflix Eureka)** | `8761` | Service registration and dynamic discovery |
| **API Gateway (Spring Cloud Gateway)** | `8080` | Centralized routing and request forwarding |
| **Auth Service** | `8081` | Spring Security, user management, and JWT generation/verification |
| **Product Service** | `8083` | Product catalog CRUD, inventory management, and REST APIs |
| **MySQL 8.0 Database** | `3306` | `agri_marketplace` schema (`allowPublicKeyRetrieval=true`, `useSSL=false`) |
| **Apache Kafka** | `agri-product-events` | Asynchronous product event publishing via `ProductEventProducer` |

### Key Backend Components (`Capstone-Agriculture-Marketplace/backend/product-service/`)
- **Package:** `com.agrimarket.product`
- **Exception Handling:** `exception/GlobalExceptionHandler.java` (`@RestControllerAdvice`) returns standardized JSON error responses for `IllegalArgumentException` (`400 Bad Request`) and unexpected errors (`500 Internal Server Error`).
- **Event Streaming:** `kafka/ProductEventProducer.java` (`@Service`) publishes catalog change events asynchronously to the `agri-product-events` Kafka topic using `KafkaTemplate<String, Object>`.
- **Seeded Sample Data:** `Organic Sona Masoori Rice` (Grains, `65.0 / kg`).

### Screenshots
Located under `Capstone-Agriculture-Marketplace/screenshots/`:
- `angular.png` — Angular frontend view
- `local_host.png` — Localhost running service view
- `post_man.png` — Postman API testing output
- `spring_cloud.png` — Spring Cloud / microservices view
