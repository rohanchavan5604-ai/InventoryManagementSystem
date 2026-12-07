package com.Entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
public class StockTransaction {

    @Id
            @GeneratedValue(strategy = GenerationType.IDENTITY)
    int transationid;
    String transationtype;
    double quantity;
    LocalDate transationdate;
    String remark;
    @ManyToOne
            @JoinColumn(name = "product_id")
            @JsonIgnoreProperties("stocktransactionlist")
    Product product;

    public StockTransaction() {
    }

    public int getTransationid() {
        return transationid;
    }

    public void setTransationid(int transationid) {
        this.transationid = transationid;
    }

    public String getTransationtype() {
        return transationtype;
    }

    public void setTransationtype(String transationtype) {
        this.transationtype = transationtype;
    }

    public double getQuantity() {
        return quantity;
    }

    public void setQuantity(double quantity) {
        this.quantity = quantity;
    }

    public LocalDate getTransationdate() {
        return transationdate;
    }

    public void setTransationdate(LocalDate transationdate) {
        this.transationdate = transationdate;
    }

    public String getRemark() {
        return remark;
    }

    public void setRemark(String remark) {
        this.remark = remark;
    }

    public Product getProduct() {
        return product;
    }

    public void setProduct(Product product) {
        this.product = product;
    }
}
