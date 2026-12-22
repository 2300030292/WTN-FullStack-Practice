package com.agrimarket.notification;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {
    private final NotificationRepository repo;
    public NotificationController(NotificationRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Notification> all(@RequestParam(required = false) Long userId) {
        return userId != null ? repo.findByUserId(userId) : repo.findAll();
    }

    @KafkaListener(topics = "order-placed", groupId = "notification-group")
    public void onOrderPlaced(String payload) {
        String[] parts = payload.split(":");
        Long productId = parts.length > 0 ? Long.parseLong(parts[0].trim()) : 0L;
        String qty = parts.length > 1 ? parts[1].trim() : "0";
        String orderNo = parts.length > 2 ? parts[2].trim() : "UNKNOWN";
        Long userId = parts.length > 3 ? Long.parseLong(parts[3].trim()) : 0L;

        Notification n = new Notification();
        n.setUserId(userId);
        n.setOrderNumber(orderNo);
        n.setMessage("Order " + orderNo + " confirmed for product #" + productId + " (" + qty + " kg).");
        repo.save(n);
    }

    @KafkaListener(topics = "payment-completed", groupId = "notification-group")
    public void onPaymentCompleted(String payload) {
        String[] parts = payload.split(":");
        Notification n = new Notification();
        n.setUserId(0L);
        n.setOrderNumber(parts.length > 0 ? "ORDER#" + parts[0].trim() : null);
        n.setMessage("Payment completed: " + payload);
        repo.save(n);
    }
}
