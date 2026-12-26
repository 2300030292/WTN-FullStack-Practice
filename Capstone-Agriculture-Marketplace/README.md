# Agriculture Marketplace Platform (#17)
**Student:** Kalyanam Narendra (2300030292) | **Batch:** 1 | **Mentor:** S Sandeepkumar
**Tech Stack:** Spring Boot 3.3.6 (Java 17), Spring Cloud Eureka, Spring Cloud Gateway, Spring Security + JWT, MySQL 8.0, Apache Kafka, Angular/React

## Architecture & Service Map
- discovery-server (8761): Netflix Eureka Service Registry
- api-gateway (8080): Central routing and CORS handling
- auth-service (8081): Registration, login, and JWT issuance
- product-service (8083): Product catalog CRUD, MySQL JPA, Kafka producer

## Database & Kafka Notes
- Database: agri_marketplace (seeded with Organic Sona Masoori Rice).
- JDBC URL uses allowPublicKeyRetrieval=true and useSSL=false for MySQL 8.0.
- Kafka topic: agri-product-events.