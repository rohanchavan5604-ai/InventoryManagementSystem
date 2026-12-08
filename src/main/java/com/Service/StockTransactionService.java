package com.Service;

import com.Entity.Product;
import com.Entity.StockTransaction;
import com.Repository.ProductRepository;
import com.Repository.StockTransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class StockTransactionService {

    @Autowired
    StockTransactionRepository stersp;
    @Autowired
    ProductRepository presp;

    public String stockin(int productid, double quantity, String remark) {
        Product p = presp.findById(productid).orElse(null);

        if (p == null) {
            return "No Matching Product Found";
        }
        if (quantity <= 0) {
            return "Quantity must Greater than 0";
        }
        p.setQuantity(p.getQuantity() + quantity);
        presp.save(p);

        StockTransaction intransaction = new StockTransaction();
        intransaction.setTransationtype("IN");
        intransaction.setQuantity(quantity);
        intransaction.setTransationdate(LocalDate.now());
        intransaction.setRemark(remark);
        intransaction.setProduct(p);
        stersp.save(intransaction);

        return "Stock in transactionn performed successfully";
    }

    public String stockout(int productid, double quantity, String remark) {
        Product p = presp.findById(productid).orElse(null);

        if (p == null) {
            return "No Matching Product Found";
        }
        if (quantity <= 0) {
            return "Quantity must Greater than 0";
        }
        p.setQuantity(p.getQuantity() - quantity);
        presp.save(p);

        StockTransaction outtransaction = new StockTransaction();
        outtransaction.setTransationtype("OUT");
        outtransaction.setQuantity(quantity);
        outtransaction.setTransationdate(LocalDate.now());
        outtransaction.setRemark(remark);
        outtransaction.setProduct(p);
        stersp.save(outtransaction);

        return "Stock out transaction performed successfully";

    }

    public List<StockTransaction> findalltransaction(){
        return stersp.findAll();
    }

    public List<StockTransaction>findtransactionbyproductid(int productid){
        return stersp.findByProduct_productid(productid);
    }

}
