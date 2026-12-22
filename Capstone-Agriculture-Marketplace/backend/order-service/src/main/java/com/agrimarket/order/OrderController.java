package com.agrimarket.order;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderRepository repo;
    private final KafkaTemplate<String, String> kafkaTemplate;
    public OrderController(OrderRepository repo, KafkaTemplate<String, String> kafkaTemplate) {
        this.repo = repo;
        this.kafkaTemplate = kafkaTemplate;
    }

    @GetMapping
    public List<Order> all(@RequestParam(required = false) Long customerUserId) {
        return customerUserId != null ? repo.findByCustomerUserId(customerUserId) : repo.findAll();
    }

    @PostMapping
    public ResponseEntity<Order> place(@Valid @RequestBody Order order) {
        order.setStatus("CONFIRMED");
        Order saved = repo.save(order);
        String payload = saved.getProductId() + ":" + saved.getQuantity() + ":" + saved.getOrderNumber() + ":" + saved.getCustomerUserId();
        kafkaTemplate.send("order-placed", saved.getOrderNumber(), payload);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Order> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return repo.findById(id).map(o -> {
            o.setStatus(body.getOrDefault("status", o.getStatus()));
            return ResponseEntity.ok(repo.save(o));
        }).orElse(ResponseEntity.notFound().build());
    }
}
