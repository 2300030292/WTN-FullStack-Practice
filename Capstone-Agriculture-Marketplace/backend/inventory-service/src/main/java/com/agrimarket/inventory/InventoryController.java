package com.agrimarket.inventory;
import org.springframework.http.*;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.*;

@RestController
@RequestMapping("/api/inventory")
public class InventoryController {
    private final InventoryRepository repo;
    public InventoryController(InventoryRepository repo) { this.repo = repo; }

    @GetMapping("/{productId}")
    public ResponseEntity<Inventory> get(@PathVariable Long productId) {
        return repo.findByProductId(productId).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{productId}")
    public Inventory upsert(@PathVariable Long productId, @RequestBody Map<String, BigDecimal> body) {
        Inventory inv = repo.findByProductId(productId).orElseGet(() -> {
            Inventory n = new Inventory();
            n.setProductId(productId);
            return n;
        });
        if (body.containsKey("availableQty")) inv.setAvailableQty(body.get("availableQty"));
        if (body.containsKey("lowStockThreshold")) inv.setLowStockThreshold(body.get("lowStockThreshold"));
        return repo.save(inv);
    }

    @KafkaListener(topics = "order-placed", groupId = "inventory-group")
    public void onOrderPlaced(String payload) {
        // Expected payload format: productId:quantity
        try {
            String[] parts = payload.split(":");
            Long productId = Long.parseLong(parts[0].trim());
            BigDecimal qty = new BigDecimal(parts[1].trim());
            repo.findByProductId(productId).ifPresent(inv -> {
                BigDecimal nextAvail = inv.getAvailableQty().subtract(qty).max(BigDecimal.ZERO);
                inv.setAvailableQty(nextAvail);
                inv.setReservedQty(inv.getReservedQty().add(qty));
                repo.save(inv);
            });
        } catch (Exception ignored) {}
    }
}
