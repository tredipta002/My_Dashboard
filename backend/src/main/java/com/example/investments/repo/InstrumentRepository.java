package com.example.investments.repo;
import com.example.investments.domain.Instrument; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface InstrumentRepository extends JpaRepository<Instrument,UUID> { List<Instrument> findByOwnerIdOrderByName(String ownerId); }
