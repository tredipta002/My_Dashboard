package com.example.investments.life.api;

import com.example.investments.life.domain.OwnedEntity;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

/** Generic owner-scoped CRUD. Subclasses only set the entity type and the URL; override hooks for validation. */
public abstract class CrudController<T extends OwnedEntity> {
  public static final String OWNER = "local-user"; // matches SecurityConfig's dev-only single user

  @PersistenceContext protected EntityManager em;
  private final Class<T> type;
  private final String entityName;

  protected CrudController(Class<T> type) {
    this.type = type;
    this.entityName = type.getAnnotation(Entity.class).name();
  }

  protected void validate(T body) {}
  protected void beforeDelete(T existing) {}

  protected static ResponseStatusException bad(String message) {
    return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
  }

  @GetMapping @Transactional(readOnly = true)
  public List<T> list() {
    return em.createQuery("select e from " + entityName + " e where e.ownerId = :o", type)
        .setParameter("o", OWNER).getResultList();
  }

  @PostMapping @Transactional
  public T create(@RequestBody T body) {
    validate(body);
    body.id = null; body.ownerId = OWNER;
    em.persist(body);
    return body;
  }

  @PutMapping("/{id}") @Transactional
  public T update(@PathVariable UUID id, @RequestBody T body) {
    find(id);
    validate(body);
    body.id = id; body.ownerId = OWNER;
    return em.merge(body);
  }

  @DeleteMapping("/{id}") @Transactional
  public void delete(@PathVariable UUID id) {
    T existing = find(id);
    beforeDelete(existing);
    em.remove(existing);
  }

  private T find(UUID id) {
    T e = em.find(type, id);
    if (e == null || !OWNER.equals(e.ownerId)) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Not found");
    return e;
  }
}
