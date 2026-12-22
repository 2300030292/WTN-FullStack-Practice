package com.agrimarket.payment;
import org.springframework.http.*;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {
    private final PaymentRepository repo;
    private final KafkaTemplate<String, String> kafkaTemplate;
    public PaymentController(PaymentRepository repo, KafkaTemplate<String, String> kafkaTemplate) {
        this.repo = repo;
        this.kafkaTemplate = kafkaTemplate;
    }

    @GetMapping
    public List<Payment> all() { return repo.findAll(); }

    @PostMapping
    public ResponseEntity<Payment> pay(@RequestBody Payment payment) {
        payment.setStatus("SUCCESS");
        Payment saved = repo.save(payment);
        kafkaTemplate.send("payment-completed", saved.getPaymentRef(), saved.getOrderId() + ":" + saved.getAmount());
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}
