package com.example.investments.repo;
import com.example.investments.domain.InvestmentAccount; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface AccountRepository extends JpaRepository<InvestmentAccount,UUID> { List<InvestmentAccount> findByOwnerIdOrderByName(String ownerId); }
