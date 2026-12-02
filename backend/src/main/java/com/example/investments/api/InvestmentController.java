package com.example.investments.api;
import com.example.investments.domain.*; import com.example.investments.repo.*;
import jakarta.validation.Valid; import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal; import java.time.LocalDate; import java.util.*;
@RestController @RequestMapping("/api")
@CrossOrigin(origins="http://localhost:5173")
public class InvestmentController {
 private final InstrumentRepository instruments; private final AccountRepository accounts; private final TransactionRepository transactions;
 public InvestmentController(InstrumentRepository i, AccountRepository a, TransactionRepository t){instruments=i;accounts=a;transactions=t;}
 @GetMapping("/health") public Map<String,String> health(){return Map.of("status","ok");}
 @GetMapping("/instruments") public List<Instrument> instruments(){return instruments.findByOwnerIdOrderByName("local-user");}
 @PostMapping("/instruments") public Instrument createInstrument(@Valid @RequestBody Instrument i){return instruments.save(i);}
 @PatchMapping("/instruments/{id}/price") public Instrument price(@PathVariable UUID id,@Valid @RequestBody PriceUpdate p){
  Instrument i=instruments.findById(id).orElseThrow(); i.setLatestPrice(p.price()); return instruments.save(i);
 }
 public record PriceUpdate(@NotNull @DecimalMin("0.0") BigDecimal price){}
 @GetMapping("/accounts") public List<InvestmentAccount> accounts(){return accounts.findByOwnerIdOrderByName("local-user");}
 @PostMapping("/accounts") public InvestmentAccount createAccount(@Valid @RequestBody AccountRequest r){
  InvestmentAccount a=new InvestmentAccount(); a.setName(r.name()); a.setBroker(r.broker()); a.setAccountReference(r.accountReference()); a.setCurrency(r.currency()==null?"INR":r.currency()); return accounts.save(a);
 }
 public record AccountRequest(@NotBlank String name,@NotBlank String broker,String accountReference,String currency){}
 @GetMapping("/transactions") public List<InvestmentTransaction> transactions(){return transactions.findByOwnerIdOrderByTradeDateDesc("local-user");}
 @PostMapping("/transactions") public InvestmentTransaction createTransaction(@Valid @RequestBody TxRequest r){
  InvestmentTransaction t=new InvestmentTransaction(); apply(t,r); return transactions.save(t);
 }
 @PutMapping("/transactions/{id}") public InvestmentTransaction updateTransaction(@PathVariable UUID id,@Valid @RequestBody TxRequest r){
  InvestmentTransaction t=transactions.findById(id).orElseThrow(); apply(t,r); return transactions.save(t);
 }
 @DeleteMapping("/transactions/{id}") public void deleteTransaction(@PathVariable UUID id){transactions.deleteById(id);}
 private void apply(InvestmentTransaction t,TxRequest r){
  t.setTransactionType(r.transactionType()); t.setTradeDate(r.tradeDate()); t.setQuantity(r.quantity());
  t.setUnitPrice(r.unitPrice()); t.setFees(nvl(r.fees())); t.setTaxes(nvl(r.taxes()));
  t.setCurrency(r.currency()==null?"INR":r.currency()); t.setStrategy(r.strategy()); t.setNotes(r.notes());
  if(r.instrumentId()!=null)t.setInstrument(instruments.findById(r.instrumentId()).orElseThrow());
  if(r.accountId()!=null)t.setAccount(accounts.findById(r.accountId()).orElseThrow());
 }
 private BigDecimal nvl(BigDecimal v){return v==null?BigDecimal.ZERO:v;}
 public record TxRequest(@NotNull TransactionType transactionType,@NotNull LocalDate tradeDate,
  @NotNull @DecimalMin("0.0") BigDecimal quantity,@NotNull @DecimalMin("0.0") BigDecimal unitPrice,
  BigDecimal fees,BigDecimal taxes,String currency,UUID accountId,UUID instrumentId,String strategy,String notes){}
}
