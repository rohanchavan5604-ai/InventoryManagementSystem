package com.Repository;

import com.Entity.StockTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StockTransactionRepository extends JpaRepository<StockTransaction,Integer> {

    List<StockTransaction> findByProduct_productid(int productid);

}
