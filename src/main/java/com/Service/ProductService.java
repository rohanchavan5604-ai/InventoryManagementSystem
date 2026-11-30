package com.Service;

import com.Entity.Product;
import com.Repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    @Autowired
    ProductRepository presp;

    //add single product
    public String addproduct(Product p){
        presp.save(p);
        return "Product record added successfully";
    }

    //find all products
    public List<Product> findallproducts(){
        return presp.findAll();
    }

    //find product by id
    public Product findbyid(int productid){
        return presp.findById(productid) .orElse(null);
    }

    //delete product by id
    public String deletebyid(int productid){
        if(presp.existsById(productid)){
            presp.deleteById(productid);
            return "Product record delete successfully";
        }else{
            return "No matching product record found for given productid";
        }
    }

    //update product by id
    public String updatebyid(int productid, Product newprod){
        Product existingprod=presp.findById(productid) .orElse(null);
        if(existingprod==null){
            return "No matching record found for given productid";
        }
        if (newprod.getName() != null) {
            existingprod.setName(newprod.getName());
        }
        if (newprod.getBrand() != null) {
            existingprod.setBrand(newprod.getBrand());
        }
        if (newprod.getQuantity()!=0.0) {
            existingprod.setQuantity(newprod.getQuantity());
        }
        if (newprod.getDescription() != null) {
            existingprod.setDescription(newprod.getDescription());
        }
        if (newprod.getCategoryid() != 0) {
            existingprod.setCategoryid(newprod.getCategoryid());
        }
        if (newprod.getMinstocklevel() != 0.0) {
            existingprod.setMinstocklevel(newprod.getMinstocklevel());
        }
        if (newprod.getPrice() != 0.0) {
            existingprod.setPrice(newprod.getPrice());
        }
        presp.save(existingprod);

        return "Product record updated successfully";
    }

    //find by name
    public List<Product> findbyname(String name){
        return presp.findByName(name);
    }

    //find by brand
    public List<Product> findbybrand(String brand){
        return presp.findByBrand(brand);
    }

    //find by product
    public Product findbyproduct(long productcode){
        return presp.findByProductcode(productcode);
    }

    //find by category id
    public List<Product> findbycategoryid(int categoryid){
        return presp.findByCategoryid(categoryid);
    }

    //find by price
    public List<Product>findbyprice(double price){
        return presp.findByPrice(price);
    }

    //find by price gt
    public List<Product>findbypricegt(double price){
        return presp.findByPriceGreaterThan(price);
    }

    //find by price lt
    public List<Product>findbypricelt(double price){
        return presp.findByPriceLessThan(price);
    }

}
