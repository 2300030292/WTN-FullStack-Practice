# Agriculture Marketplace Platform (#17)

Full-stack **Java 17 & Spring Boot 3.3.6 Microservices** platform for farmers, buyers, and admins with JWT auth, MySQL (`agri_marketplace`), and Apache Kafka (`agri-product-events`).

**Student:** Kalyanam Narendra (`2300030292`) | **Batch 1** (S Sandeepkumar) | **Deadline:** Dec 29, 2026

## Services
| Service | Port / Topic | Role |
| :--- | :--- | :--- |
| discovery-server | `8761` | Netflix Eureka |
| api-gateway | `8080` | Spring Cloud Gateway |
| auth-service | `8081` | Auth & JWT |
| product-service | `8083` | Catalog CRUD, `GlobalExceptionHandler`, `ProductEventProducer` |
| MySQL 8.0 | `3306` | `agri_marketplace` |
| Kafka | `agri-product-events` | Event streaming |

## Run Order (in `backend/`)
1. `mvn -f discovery-server/pom.xml spring-boot:run`
2. `mvn -f auth-service/pom.xml spring-boot:run`
3. `mvn -f product-service/pom.xml spring-boot:run`
4. `mvn -f api-gateway/pom.xml spring-boot:run`

## Screenshots
`screenshots/Capstone output image-1.png`, `Capstone output image-2.png`, `post_man.png`, `capture-demo.ps1`
