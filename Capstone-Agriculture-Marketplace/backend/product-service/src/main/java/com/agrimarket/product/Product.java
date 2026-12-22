package com.agrimarket.product;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "products")
public class Product {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "farmer_id", nullable = false)
    private Long farmerId;
    @Column(name = "category_id", nullable = false)
    private Long categoryId;
    @Column(nullable = false)
    private String name;
    private String description;
    private String unit = "kg";
    @Column(name = "price_per_unit", nullable = false)
    private BigDecimal pricePerUnit;
    @Column(name = "is_organic")
    private Boolean isOrganic = false;
    private String status = "AVAILABLE";
    public Long getId() { return id; }
    public Long getFarmerId() { return farmerId; }
    public void setFarmerId(Long farmerId) { this.farmerId = farmerId; }
    public Long getCategoryId() { return categoryId; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getUnit() { return unit; }
    public void setUnit(String unit) { this.unit = unit; }
    public BigDecimal getPricePerUnit() { return pricePerUnit; }
    public void setPricePerUnit(BigDecimal pricePerUnit) { this.pricePerUnit = pricePerUnit; }
    public Boolean getIsOrganic() { return isOrganic; }
    public void setIsOrganic(Boolean isOrganic) { this.isOrganic = isOrganic; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
