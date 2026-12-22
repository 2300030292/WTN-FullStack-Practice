package com.agrimarket.payment;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "payments")
public class Payment {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "order_id", nullable = false)
    private Long orderId;
    @Column(name = "payment_ref", nullable = false, unique = true)
    private String paymentRef = "PAY-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    @Column(nullable = false)
    private BigDecimal amount;
    private String method = "UPI";
    private String status = "SUCCESS";
    @Column(name = "paid_at")
    private Instant paidAt = Instant.now();
    public Long getId() { return id; }
    public Long getOrderId() { return orderId; }
    public void setOrderId(Long orderId) { this.orderId = orderId; }
    public String getPaymentRef() { return paymentRef; }
    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }
    public String getMethod() { return method; }
    public void setMethod(String method) { this.method = method; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Instant getPaidAt() { return paidAt; }
}
