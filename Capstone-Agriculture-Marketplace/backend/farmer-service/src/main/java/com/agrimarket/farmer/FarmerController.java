package com.agrimarket.farmer;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/farmers")
public class FarmerController {
    private final FarmerRepository repo;
    public FarmerController(FarmerRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Farmer> all() { return repo.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Farmer> byId(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Farmer> create(@Valid @RequestBody Farmer farmer) {
        return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(farmer));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Farmer> update(@PathVariable Long id, @Valid @RequestBody Farmer input) {
        return repo.findById(id).map(f -> {
            f.setFullName(input.getFullName());
            f.setFarmName(input.getFarmName());
            f.setLocation(input.getLocation());
            f.setPhone(input.getPhone());
            return ResponseEntity.ok(repo.save(f));
        }).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/sales-summary")
    public Map<String, Object> salesSummary(@PathVariable Long id) {
        return Map.of("farmerId", id, "totalOrders", 0, "grossRevenue", 0.0, "currency", "INR");
    }
}
