package com.example.investments.life.api;

import com.example.investments.life.domain.LifeDomain.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.Set;

/** One tiny controller per resource; all behaviour lives in CrudController. */
public final class LifeControllers {
  private LifeControllers() {}

  @RestController @RequestMapping("/api/routine")
  public static class Routine extends CrudController<RoutineBlock> {
    public Routine() { super(RoutineBlock.class); }
    @Override protected void validate(RoutineBlock b) {
      if (b.dayOfWeek == null || b.startTime == null || b.endTime == null) throw bad("Day, start and end are required");
      if (!b.startTime.matches("\\d{2}:\\d{2}") || !b.endTime.matches("\\d{2}:\\d{2}")) throw bad("Times must be HH:mm");
    }
  }

  @RestController @RequestMapping("/api/workout-plan")
  public static class WorkoutPlans extends CrudController<WorkoutPlan> { public WorkoutPlans() { super(WorkoutPlan.class); } }

  @RestController @RequestMapping("/api/workout-exercises")
  public static class WorkoutExercises extends CrudController<WorkoutExercise> { public WorkoutExercises() { super(WorkoutExercise.class); } }

  @RestController @RequestMapping("/api/workout-log")
  public static class WorkoutLogs extends CrudController<WorkoutLog> { public WorkoutLogs() { super(WorkoutLog.class); } }

  @RestController @RequestMapping("/api/meal-plan")
  public static class MealPlans extends CrudController<MealPlan> { public MealPlans() { super(MealPlan.class); } }

  @RestController @RequestMapping("/api/meal-log")
  public static class MealLogs extends CrudController<MealLog> { public MealLogs() { super(MealLog.class); } }

  @RestController @RequestMapping("/api/todos")
  public static class Todos extends CrudController<TodoItem> {
    public Todos() { super(TodoItem.class); }
    @Override protected void validate(TodoItem t) {
      if (t.title == null || t.title.isBlank()) throw bad("Title is required");
    }
  }

  @RestController @RequestMapping("/api/habits")
  public static class Habits extends CrudController<HabitDefinition> { public Habits() { super(HabitDefinition.class); } }

  @RestController @RequestMapping("/api/habit-checks")
  public static class HabitChecks extends CrudController<HabitCheck> { public HabitChecks() { super(HabitCheck.class); } }

  @RestController @RequestMapping("/api/body")
  public static class Body extends CrudController<BodyMeasurement> { public Body() { super(BodyMeasurement.class); } }

  @RestController @RequestMapping("/api/money/accounts")
  public static class MoneyAccounts extends CrudController<MoneyAccount> {
    private static final Set<String> TYPES = Set.of("BANK", "CASH", "WALLET", "SAVINGS", "CARD", "OTHER");
    public MoneyAccounts() { super(MoneyAccount.class); }
    @Override protected void validate(MoneyAccount a) {
      if (a.name == null || a.name.isBlank()) throw bad("Account name is required");
      if (a.accountType == null || !TYPES.contains(a.accountType)) throw bad("Unknown account type");
      if (a.openingBalance == null) a.openingBalance = BigDecimal.ZERO;
    }
    @Override protected void beforeDelete(MoneyAccount a) {
      Long n = em.createQuery("select count(t) from MoneyTransaction t where t.ownerId = :o and (t.accountId = :id or t.toAccountId = :id)", Long.class)
          .setParameter("o", OWNER).setParameter("id", a.id).getSingleResult();
      if (n > 0) throw new ResponseStatusException(HttpStatus.CONFLICT, "Account has " + n + " transactions. Delete or move them first.");
    }
  }

  @RestController @RequestMapping("/api/money/transactions")
  public static class MoneyTransactions extends CrudController<MoneyTransaction> {
    private static final Set<String> KINDS = Set.of("INCOME", "EXPENSE", "TRANSFER");
    public MoneyTransactions() { super(MoneyTransaction.class); }
    @Override protected void validate(MoneyTransaction t) {
      if (t.kind == null || !KINDS.contains(t.kind)) throw bad("Kind must be INCOME, EXPENSE or TRANSFER");
      if (t.amount == null || t.amount.signum() <= 0) throw bad("Amount must be greater than zero");
      if (t.txDate == null || t.accountId == null) throw bad("Date and account are required");
      if (em.find(MoneyAccount.class, t.accountId) == null) throw bad("Unknown account");
      if ("TRANSFER".equals(t.kind)) {
        if (t.toAccountId == null) throw bad("Choose the destination account");
        if (t.toAccountId.equals(t.accountId)) throw bad("Source and destination must differ");
        if (em.find(MoneyAccount.class, t.toAccountId) == null) throw bad("Unknown destination account");
      } else {
        t.toAccountId = null;
        if (t.category == null || t.category.isBlank()) t.category = "Uncategorized";
      }
    }
  }

  @RestController @RequestMapping("/api/money/budgets")
  public static class Budgets extends CrudController<Budget> {
    public Budgets() { super(Budget.class); }
    @Override protected void validate(Budget b) {
      if (b.budgetMonth == null || !b.budgetMonth.matches("\\d{4}-\\d{2}")) throw bad("Month must be yyyy-MM");
      if (b.category == null || b.category.isBlank()) throw bad("Category is required");
      if (b.limitAmount == null || b.limitAmount.signum() < 0) throw bad("Limit must be zero or more");
    }
  }
}
