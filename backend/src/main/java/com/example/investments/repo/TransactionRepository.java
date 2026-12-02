package com.example.investments.repo;
import com.example.investments.domain.InvestmentTransaction; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface TransactionRepository extends JpaRepository<InvestmentTransaction,UUID> { List<InvestmentTransaction> findByOwnerIdOrderByTradeDateDesc(String ownerId); }
