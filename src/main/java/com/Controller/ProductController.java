package com.Controller;

import com.Entity.Product;
import com.Service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class ProductController {

    @Autowired
    ProductService service;

    //add single product
    @PostMapping("/addproduct")
    public String addproduct(@RequestBody Product p) {
        return service.addproduct(p);
    }

    //find all product
    @GetMapping("/findallproduct")
    public List<Product> findallproduct() {
        return service.findallproducts();
    }

    //find product by id
    @GetMapping("/findbyproductid")
    public Product findbyprodid(@RequestParam int productid) {
        return service.findbyid(productid);
    }

    //delete product by id
    @DeleteMapping("/deleteproduct")
    public String deleteproduct(@RequestParam int productid) {
        return service.deletebyid(productid);
    }

    //update product by productid
    @PatchMapping("/updateproduct")
    public String updateproduct(@RequestParam int productid,
                                @RequestBody Product newprod) {
        return service.updatebyid(productid, newprod);
    }


    //find product by name
    @GetMapping("/findbyname")
    public List<Product> findbyname(@RequestParam String name) {
        return service.findbyname(name);
    }

    //find product by brand
    @GetMapping("/findbybrand")
    public List<Product> findbybrand(@RequestParam String brand) {
        return service.findbybrand(brand);
    }


    //find product by product code
    @GetMapping("/findbyproductcode")
    public Product findbyproductcode(@RequestParam long productcode) {
        return service.findbyproduct(productcode);
    }

    // find product by categoryid
    @GetMapping("/findbycategoryid")
    public List<Product> findbycategoryid(@RequestParam int categoryid) {
        return service.findbycategoryid(categoryid);
    }

    // find product by price
    @GetMapping("/findbyprice")
    public List<Product> findbyprice(@RequestParam double price) {
        return service.findbyprice(price);
    }

    //find product by price gt
    @GetMapping("/findbypricegt")
    public List<Product> findbypricegt(@RequestParam double price) {
        return service.findbypricegt(price);
    }

    // findproduct by price less than
    @GetMapping("/findbypricelt")
    public List<Product> findbypricelt(@RequestParam double price) {
        return service.findbypricelt(price);
    }

}