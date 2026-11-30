package com.Repository;

import com.Entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Integer> {

    //find product by name
    public List<Product> findByName(String name);

    //find product by brand
    public List<Product>findByBrand(String brand);

    //find product by product code
    public Product findByProductcode(long code);

    //find product by categoryid
    public List<Product> findByCategoryid(int categoryid);

    //find product by price
    public List<Product> findByPrice(double price);

    //find product by price gt
    public List<Product>findByPriceGreaterThan(double price);

    //find product by price lt
    public List<Product>findByPriceLessThan(double price);


}
