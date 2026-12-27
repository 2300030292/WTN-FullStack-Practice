# Agriculture Marketplace Platform (#17)

A full-stack **Java 17 & Spring Boot 3.3.6 Microservices** platform designed to connect farmers, buyers, and admins with an agricultural produce catalog, JWT-secured authentication, MySQL persistence, and event-driven inventory updates via Apache Kafka.

**Student:** Kalyanam Narendra (`2300030292`)  
**Track:** Wipro TalentNext Full-Stack Capstone (Batch 1, S Sandeepkumar)  
**Target Deadline:** December 29, 2026

---

## Microservices Overview

| # | Service / Component | Port / Topic | Responsibilities |
| :- | :--- | :--- | :--- |
| 1 | **Discovery Server (Netflix Eureka)** | `8761` | Service registration and dynamic discovery across microservices |
| 2 | **API Gateway (Spring Cloud Gateway)** | `8080` | Centralized API routing, request forwarding, and single entry point |
| 3 | **auth-service** | `8081` | User registration, login, Spring Security, and JWT issuance/verification |
| 4 | **product-service** | `8083` | Produce catalog CRUD, inventory management, REST APIs, and Kafka event publishing |
| 5 | **MySQL 8.0 Database** | `3306` | `agri_marketplace` schema (`allowPublicKeyRetrieval=true`, `useSSL=false`) |
| 6 | **Apache Kafka** | `agri-product-events` | Asynchronous product catalog & stock event streaming via `ProductEventProducer` |

---

## Project Structure

```text
Capstone-Agriculture-Marketplace/
├── backend/
│   ├── discovery-server/          # Port 8761 (Netflix Eureka)
│   ├── api-gateway/               # Port 8080 (Spring Cloud Gateway)
│   ├── auth-service/              # Port 8081 (Spring Security + JWT)
│   └── product-service/           # Port 8083 (com.agrimarket.product)
│       ├── exception/GlobalExceptionHandler.java
│       └── kafka/ProductEventProducer.java
├── database/                      # MySQL schema & seed data (agri_marketplace)
├── frontend/                      # Web portal UI
├── postman/                       # API testing collection
├── screenshots/
│   ├── Capstone output image-1.png
│   ├── Capstone output image-2.png
│   ├── capture-demo.ps1
│   └── post_man.png
├── docker-compose.yml             # Supporting infrastructure setup
└── README.md
Prerequisites
Java 17+ (JDK 17 recommended)

Apache Maven 3.9+

MySQL 8.0+ (running on port 3306)

Apache Kafka (or Docker Desktop for docker-compose.yml)

Visual Studio Code (with Extension Pack for Java & Spring Boot Extension Pack)

Step 1: Database & Infrastructure Setup
Ensure MySQL 8.0 is running on port 3306 with database agri_marketplace:

SQL
CREATE DATABASE IF NOT EXISTS agri_marketplace;
JDBC connection defaults:

DB_URL: jdbc:mysql://localhost:3306/agri_marketplace?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC

DB_USERNAME: root

DB_PASSWORD: (your local MySQL password)

Start Kafka / supporting services (if using Docker):

PowerShell
docker-compose up -d
Step 2: Build & Run Microservices
Open separate terminals inside Capstone-Agriculture-Marketplace/backend/ and start in order:

PowerShell
# 1. Start Eureka Discovery Server (8761)
mvn -f discovery-server/pom.xml spring-boot:run

# 2. Start Auth Service (8081)
mvn -f auth-service/pom.xml spring-boot:run

# 3. Start Product Service (8083)
mvn -f product-service/pom.xml spring-boot:run

# 4. Start API Gateway (8080)
mvn -f api-gateway/pom.xml spring-boot:run
Key Backend Components (product-service)
Package: com.agrimarket.product

Global Exception Handling (exception/GlobalExceptionHandler.java): @RestControllerAdvice returning standardized JSON ResponseEntity> payloads with null-safe error messages (400 Bad Request for IllegalArgumentException, 500 Internal Server Error for unexpected errors).

Kafka Event Producer (kafka/ProductEventProducer.java): @Service publishing catalog change events asynchronously to the agri-product-events topic using KafkaTemplate<String, Object>.

Seeded Sample Data: Organic Sona Masoori Rice (Grains, ₹65.0 / kg).

Screenshots & Demo Artifacts
Located in screenshots/:

Capstone output image-1.png — Application / architecture output view

Capstone output image-2.png — Agriculture marketplace catalog & dashboard output

post_man.png — Postman REST API testing output

capture-demo.ps1 — PowerShell script for capturing demo outputs

Troubleshooting
Port already in use: Check active processes with netstat -ano | findstr 8080 (or 8081, 8083, 8761).

MySQL Access denied: Verify DB_USERNAME and DB_PASSWORD match your local MySQL root credentials.

Kafka connection errors: Confirm Kafka is running on localhost:9092 before starting product-service.
