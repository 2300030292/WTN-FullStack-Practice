# Agriculture Marketplace Platform (Wipro TalentNext Capstone #17)

- **Student:** Kalyanam Narendra (`2300030292`)
- **Batch & Faculty:** Batch 1 — S Sandeepkumar
- **Repository:** Single repo (`WTN-FullStack-Practice`) containing `Day-01`–`Day-33` lab exercises and this capstone.

## Microservices & Ports
- `discovery-server` (Eureka): `8761`
- `api-gateway` (Spring Cloud Gateway + JWT filter): `8080`
- `auth-service` (JWT + RBAC): `8081`
- `farmer-service`: `8082`
- `product-service`: `8083`
- `order-service` (Kafka producer `order-placed`): `8084`
- `payment-service` (Kafka producer `payment-completed`): `8085`
- `inventory-service` (Kafka consumer `order-placed`): `8086`
- `notification-service` (Kafka consumer `order-placed`, `payment-completed`): `8087`
- `frontend` (React + Vite): `5173`

## Quick Run
1. `docker compose up -d` (MySQL + Zookeeper + Kafka)
2. `mvn -f backend/pom.xml test-compile`
3. Start `discovery-server`, `api-gateway`, and the domain microservices.
4. In `frontend/`: `npm install && npm run dev`
