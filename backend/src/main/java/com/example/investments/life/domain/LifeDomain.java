package com.example.investments.life.domain;

import jakarta.persistence.*;
import org.hibernate.annotations.Nationalized;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

/** All routine / diet / exercise / to-do / tracker / money entities. Times are stored as "HH:mm" text. */
public final class LifeDomain {
  private LifeDomain() {}

  @Entity(name = "RoutineBlock") @Table(name = "routine_block")
  public static class RoutineBlock extends OwnedEntity {
    @Column(name = "day_of_week", nullable = false) public String dayOfWeek;
    @Column(name = "start_time", nullable = false) public String startTime;
    @Column(name = "end_time", nullable = false) public String endTime;
    public Integer minutes;
    @Nationalized public String activity;
    @Nationalized public String category;
    @Nationalized public String details;
    @Column(name = "sort_order") public Integer sortOrder;
  }

  @Entity(name = "WorkoutPlan") @Table(name = "workout_plan")
  public static class WorkoutPlan extends OwnedEntity {
    @Column(name = "session_code", nullable = false) public String sessionCode;
    @Column(name = "day_of_week", nullable = false) public String dayOfWeek;
    @Nationalized @Column(name = "session_name", nullable = false) public String sessionName;
    @Column(name = "start_time") public String startTime;
    @Column(name = "duration_min") public Integer durationMin;
    public BigDecimal met;
    @Column(name = "session_type") public String sessionType;
  }

  @Entity(name = "WorkoutExercise") @Table(name = "workout_exercise")
  public static class WorkoutExercise extends OwnedEntity {
    @Column(name = "session_code", nullable = false) public String sessionCode;
    @Nationalized @Column(nullable = false) public String exercise;
    @Nationalized public String phase1;
    @Nationalized public String phase2;
    @Nationalized public String phase3;
    @Nationalized public String cue;
    @Column(name = "sort_order") public Integer sortOrder;
  }

  @Entity(name = "WorkoutLog") @Table(name = "workout_log")
  public static class WorkoutLog extends OwnedEntity {
    @Column(name = "log_date", nullable = false) public LocalDate logDate;
    @Nationalized @Column(name = "session_name", nullable = false) public String sessionName;
    @Column(name = "duration_min") public Integer durationMin;
    public Integer kcal;
    @Nationalized public String notes;
  }

  @Entity(name = "MealPlan") @Table(name = "meal_plan")
  public static class MealPlan extends OwnedEntity {
    @Column(name = "day_type", nullable = false) public String dayType; // TRAINING | REST | MONDAY
    @Nationalized @Column(nullable = false) public String meal;
    @Column(name = "meal_time") public String mealTime;
    @Nationalized public String food;
    @Nationalized public String notes;
    public Integer kcal;
    public Integer protein;
    @Column(name = "sort_order") public Integer sortOrder;
  }

  @Entity(name = "MealLog") @Table(name = "meal_log")
  public static class MealLog extends OwnedEntity {
    @Column(name = "log_date", nullable = false) public LocalDate logDate;
    @Nationalized @Column(nullable = false) public String meal;
    @Nationalized public String food;
    public Integer kcal;
    public Integer protein;
    @Nationalized public String notes;
  }

  @Entity(name = "TodoItem") @Table(name = "todo_item")
  public static class TodoItem extends OwnedEntity {
    @Nationalized @Column(nullable = false) public String title;
    @Nationalized public String notes;
    @Column(name = "due_date") public LocalDate dueDate;
    public String priority; // LOW | MEDIUM | HIGH
    @Nationalized public String category;
    @Column(nullable = false) public boolean done;
  }

  @Entity(name = "HabitDefinition") @Table(name = "habit_definition")
  public static class HabitDefinition extends OwnedEntity {
    @Nationalized @Column(nullable = false) public String name;
    @Column(name = "sort_order") public Integer sortOrder;
  }

  /** A row exists when the habit was done on that date. */
  @Entity(name = "HabitCheck") @Table(name = "habit_check")
  public static class HabitCheck extends OwnedEntity {
    @Column(name = "habit_id", nullable = false) public UUID habitId;
    @Column(name = "log_date", nullable = false) public LocalDate logDate;
  }

  @Entity(name = "BodyMeasurement") @Table(name = "body_measurement")
  public static class BodyMeasurement extends OwnedEntity {
    @Column(name = "measure_date", nullable = false) public LocalDate measureDate;
    @Column(name = "weight_kg") public BigDecimal weightKg;
    @Column(name = "waist_cm") public BigDecimal waistCm;
    @Column(name = "max_pushups") public Integer maxPushups;
    @Column(name = "plank_sec") public Integer plankSec;
    @Column(name = "max_pullups") public Integer maxPullups;
    @Nationalized public String notes;
  }

  @Entity(name = "MoneyAccount") @Table(name = "money_account")
  public static class MoneyAccount extends OwnedEntity {
    @Nationalized @Column(nullable = false) public String name;
    @Column(name = "account_type", nullable = false) public String accountType; // BANK | CASH | WALLET | SAVINGS | CARD | OTHER
    @Column(name = "opening_balance", nullable = false) public BigDecimal openingBalance = BigDecimal.ZERO;
  }

  /** kind = INCOME | EXPENSE | TRANSFER. Transfers move money from accountId to toAccountId and are not spending. */
  @Entity(name = "MoneyTransaction") @Table(name = "money_transaction")
  public static class MoneyTransaction extends OwnedEntity {
    @Column(name = "tx_date", nullable = false) public LocalDate txDate;
    @Column(nullable = false) public String kind;
    @Column(nullable = false) public BigDecimal amount;
    @Column(name = "account_id", nullable = false) public UUID accountId;
    @Column(name = "to_account_id") public UUID toAccountId;
    @Nationalized public String category;
    @Nationalized public String description;
  }

  @Entity(name = "Budget") @Table(name = "budget")
  public static class Budget extends OwnedEntity {
    @Column(name = "budget_month", nullable = false) public String budgetMonth; // yyyy-MM
    @Nationalized @Column(nullable = false) public String category;
    @Column(name = "limit_amount", nullable = false) public BigDecimal limitAmount;
  }
}
