package com.example.investments.life.domain;

import jakarta.persistence.*;
import java.util.UUID;

/** Base for all life-workspace entities. Public fields keep the model compact; Hibernate uses field access. */
@MappedSuperclass
public abstract class OwnedEntity {
  @Id @GeneratedValue(strategy = GenerationType.UUID) public UUID id;
  @Column(name = "owner_id", nullable = false) public String ownerId = "local-user";
}
