# Agriculture Marketplace Platform (#17)

A complete, full-stack **Java 17 & Spring Boot 3.3.6 Microservices** platform for connecting farmers, buyers, and admins — featuring independent microservices, Netflix Eureka service discovery, Spring Cloud Gateway routing, MySQL 8.0 persistence (`agri_marketplace`), JWT-secured authentication, asynchronous Apache Kafka event streaming (`agri-product-events`), and global exception handling.

**Student:** Kalyanam Narendra (`2300030292`)  
**Track:** Wipro TalentNext Full-Stack Capstone (Batch 1, S Sandeepkumar)  
**Target Deadline:** December 29, 2026

---

## Microservices Overview

| # | Service / Component | Port / Topic | Responsibilities |
| :- | :--- | :--- | :--- |
| 1 | **discovery-server** (Netflix Eureka) | `8761` | Service registration, health monitoring, and dynamic service discovery across all microservices |
| 2 | **api-gateway** (Spring Cloud Gateway) | `8080` | Centralized API routing, request forwarding, and unified single entry point |
| 3 | **auth-service** | `8081` | User registration, login, Spring Security, BCrypt password hashing, and JWT issuance/validation |
| 4 | **product-service** | `8083` | Produce catalog CRUD, inventory management, REST APIs, `GlobalExceptionHandler`, and Kafka event publishing |
| 5 | **MySQL 8.0 Database** | `3306` | `agri_marketplace` schema (`allowPublicKeyRetrieval=true`, `useSSL=false`) |
| 6 | **Apache Kafka** | `agri-product-events` | Asynchronous product catalog & stock event streaming via `ProductEventProducer` |

**Frontend Portal:** Web UI inside `frontend/`

---

## Project Structure

```text
Capstone-Agriculture-Marketplace/
├── backend/
│   ├── discovery-server/              # Port 8761 (Netflix Eureka)
│   ├── api-gateway/                   # Port 8080 (Spring Cloud Gateway)
│   ├── auth-service/                  # Port 8081 (Spring Security + JWT)
│   └── product-service/               # Port 8083 (com.agrimarket.product)
│       ├── exception/
│       │   └── GlobalExceptionHandler.java
│       └── kafka/
│           └── ProductEventProducer.java
├── database/                          # MySQL schema & seed scripts (agri_marketplace)
├── frontend/                          # Web portal UI
├── postman/                           # Postman API testing collection
├── screenshots/
│   ├── Capstone output image-1.png
│   ├── Capstone output image-2.png
│   ├── capture-demo.ps1
│   └── post_man.png
├── docker-compose.yml                 # Supporting infrastructure (Kafka / DB)
└── README.md
Prerequisites
Java 17+ (JDK 17 recommended)

Apache Maven 3.9+

MySQL 8.0+ (running on port 3306)

Apache Kafka (or Docker Desktop to run docker-compose.yml)

Visual Studio Code with recommended extensions:

Extension Pack for Java (vscjava.vscode-java-pack)

Spring Boot Extension Pack (vmware.vscode-boot-dev-pack)

Spring Boot Dashboard (vscjava.vscode-spring-boot-dashboard)

Maven for Java (vscjava.vscode-maven)

Live Server (ritwickdey.LiveServer)

MySQL Client (cweijan.vscode-mysql-client2)

REST Client (humao.rest-client)

Step 1: Database & Infrastructure Setup
Start your MySQL 8.0 server and create the database:

SQL
CREATE DATABASE IF NOT EXISTS agri_marketplace;
Run the schema and seed SQL scripts inside database/:

Windows (PowerShell / Command Prompt)

PowerShell
mysql -u root -p agri_marketplace < database\schema.sql
mysql -u root -p agri_marketplace < database\seed.sql
macOS / Linux

Bash
mysql -u root -p agri_marketplace < database/schema.sql
mysql -u root -p agri_marketplace < database/seed.sql
Note on MySQL credentials: Each microservice connects using:

DB_URL: jdbc:mysql://localhost:3306/agri_marketplace?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC

DB_USERNAME: root

DB_PASSWORD: (your local MySQL password)

If using Docker for Kafka / supporting infrastructure:

PowerShell
docker-compose up -d
Step 2: Build & Test Microservices
From inside Capstone-Agriculture-Marketplace/backend/:

PowerShell
mvn -f discovery-server/pom.xml clean package
mvn -f api-gateway/pom.xml clean package
mvn -f auth-service/pom.xml clean package
mvn -f product-service/pom.xml clean package
Step 3: Running the Project
Open separate terminals inside Capstone-Agriculture-Marketplace/backend/ and start the services in this exact order:

PowerShell
# 1. Start Eureka Discovery Server (Port 8761)
mvn -f discovery-server/pom.xml spring-boot:run

# 2. Start Auth Service (Port 8081)
mvn -f auth-service/pom.xml spring-boot:run

# 3. Start Product Service (Port 8083)
mvn -f product-service/pom.xml spring-boot:run

# 4. Start API Gateway (Port 8080)
mvn -f api-gateway/pom.xml spring-boot:run
Start the frontend portal by opening frontend/index.html with VS Code Live Server (or serving frontend/ over HTTP).

Key Backend Components (product-service)
Base Package: com.agrimarket.product

Global Exception Handling (exception/GlobalExceptionHandler.java): @RestControllerAdvice returning standardized JSON ResponseEntity> payloads with null-safe error messages (400 Bad Request for IllegalArgumentException, 500 Internal Server Error for unexpected errors).

Kafka Event Producer (kafka/ProductEventProducer.java): @Service publishing catalog and inventory change events asynchronously to the agri-product-events topic using KafkaTemplate<String, Object>.

Sample Seeded Data: Organic Sona Masoori Rice (Grains, ₹65.0 / kg).

Verification & Service URLs
Eureka Dashboard: http://localhost:8761

API Gateway: http://localhost:8080

Auth Service: http://localhost:8081

Product Service: http://localhost:8083

API & Demo Artifacts
Postman Collection: Located in postman/

Screenshots (screenshots/):

Capstone output image-1.png — Application / architecture output view

Capstone output image-2.png — Agriculture marketplace catalog & dashboard output

post_man.png — Postman REST API testing output

capture-demo.ps1 — PowerShell script for capturing demo outputs

Troubleshooting
Port already in use: Check running processes with netstat -ano | findstr 8080 (or 8081, 8083, 8761) on Windows, or lsof -i :8080 on macOS/Linux.

MySQL Access denied: Verify DB_USERNAME and DB_PASSWORD match your local MySQL root credentials.

Kafka connection errors: Confirm Apache Kafka is running on localhost:9092 before starting product-service.

CORS issues in browser: Serve frontend/ over HTTP (via VS Code Live Server) rather than double-clicking the HTML file directly.

Eureka registration delay: Wait 15–30 seconds after starting auth-service and product-service before calling them through api-gateway (8080).
