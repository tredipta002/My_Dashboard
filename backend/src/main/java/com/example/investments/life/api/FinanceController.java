package com.example.investments.life.api;

import com.example.investments.life.domain.LifeDomain.*;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.YearMonth;
import java.util.*;
import java.util.stream.Collectors;

/** Read-only roll-ups: account balances, month cash-flow and budget vs actual. */
@RestController @RequestMapping("/api/money/summary")
public class FinanceController {
  private static final String OWNER = CrudController.OWNER;
  @PersistenceContext private EntityManager em;

  public record AccountBalance(UUID id, String name, String accountType, BigDecimal balance) {}
  public record BudgetRow(UUID id, String category, BigDecimal limit, BigDecimal spent, BigDecimal remaining) {}
  public record CategorySpend(String category, BigDecimal spent) {}
  public record Summary(String month, BigDecimal netWorth, BigDecimal income, BigDecimal expense, BigDecimal net,
                        List<AccountBalance> accounts, List<BudgetRow> budgets, List<CategorySpend> unbudgeted) {}

  @GetMapping @Transactional(readOnly = true)
  public Summary summary(@RequestParam(required = false) String month) {
    String m = (month == null || !month.matches("\\d{4}-\\d{2}")) ? YearMonth.now().toString() : month;
    List<MoneyAccount> accounts = em.createQuery("select a from MoneyAccount a where a.ownerId = :o order by a.name", MoneyAccount.class)
        .setParameter("o", OWNER).getResultList();
    List<MoneyTransaction> txs = em.createQuery("select t from MoneyTransaction t where t.ownerId = :o", MoneyTransaction.class)
        .setParameter("o", OWNER).getResultList();

    Map<UUID, BigDecimal> bal = new HashMap<>();
    accounts.forEach(a -> bal.put(a.id, a.openingBalance));
    for (MoneyTransaction t : txs) {
      switch (t.kind) {
        case "INCOME" -> bal.merge(t.accountId, t.amount, BigDecimal::add);
        case "EXPENSE" -> bal.merge(t.accountId, t.amount.negate(), BigDecimal::add);
        case "TRANSFER" -> { bal.merge(t.accountId, t.amount.negate(), BigDecimal::add); bal.merge(t.toAccountId, t.amount, BigDecimal::add); }
        default -> {}
      }
    }
    List<AccountBalance> rows = accounts.stream()
        .map(a -> new AccountBalance(a.id, a.name, a.accountType, bal.getOrDefault(a.id, BigDecimal.ZERO))).toList();
    // Credit cards are liabilities: their balance is already negative when money is owed, so a plain sum is net worth.
    BigDecimal netWorth = rows.stream().map(AccountBalance::balance).reduce(BigDecimal.ZERO, BigDecimal::add);

    List<MoneyTransaction> inMonth = txs.stream().filter(t -> t.txDate.toString().startsWith(m)).toList();
    BigDecimal income = sum(inMonth, "INCOME"), expense = sum(inMonth, "EXPENSE");

    Map<String, BigDecimal> spentBy = new TreeMap<>(String.CASE_INSENSITIVE_ORDER);
    inMonth.stream().filter(t -> "EXPENSE".equals(t.kind))
        .forEach(t -> spentBy.merge(t.category == null ? "Uncategorized" : t.category.trim(), t.amount, BigDecimal::add));

    List<Budget> budgets = em.createQuery("select b from Budget b where b.ownerId = :o and b.budgetMonth = :m order by b.category", Budget.class)
        .setParameter("o", OWNER).setParameter("m", m).getResultList();
    Set<String> budgeted = new TreeSet<>(String.CASE_INSENSITIVE_ORDER);
    List<BudgetRow> budgetRows = budgets.stream().map(b -> {
      budgeted.add(b.category.trim());
      BigDecimal spent = spentBy.getOrDefault(b.category.trim(), BigDecimal.ZERO);
      return new BudgetRow(b.id, b.category, b.limitAmount, spent, b.limitAmount.subtract(spent));
    }).toList();
    List<CategorySpend> unbudgeted = spentBy.entrySet().stream().filter(e -> !budgeted.contains(e.getKey()))
        .map(e -> new CategorySpend(e.getKey(), e.getValue())).collect(Collectors.toList());

    return new Summary(m, netWorth, income, expense, income.subtract(expense), rows, budgetRows, unbudgeted);
  }

  private static BigDecimal sum(List<MoneyTransaction> txs, String kind) {
    return txs.stream().filter(t -> kind.equals(t.kind)).map(t -> t.amount).reduce(BigDecimal.ZERO, BigDecimal::add);
  }
}
