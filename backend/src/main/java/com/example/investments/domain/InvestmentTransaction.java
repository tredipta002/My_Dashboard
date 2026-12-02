package com.example.investments.domain;

import jakarta.persistence.*; 
import java.math.BigDecimal; 
import java.time.*; 
import java.util.UUID;

@Entity @Table(name="investment_transaction")
public class InvestmentTransaction {
	@Id @GeneratedValue(strategy=GenerationType.UUID) private UUID id;
	@Column(name="owner_id",nullable=false) private String ownerId="local-user";
	@ManyToOne @JoinColumn(name="account_id") private InvestmentAccount account;
	@ManyToOne @JoinColumn(name="instrument_id") private Instrument instrument;
	@Enumerated(EnumType.STRING) @Column(name="transaction_type",nullable=false) 
	private TransactionType transactionType;
	@Column(name="trade_date",nullable=false) 
	private LocalDate tradeDate;
	@Column(nullable=false,precision=22,scale=8) 
	private BigDecimal quantity=BigDecimal.ZERO;
	@Column(name="unit_price",precision=22,scale=6) private BigDecimal unitPrice=BigDecimal.ZERO;
	private BigDecimal fees=BigDecimal.ZERO; private BigDecimal taxes=BigDecimal.ZERO; 
	@Column(name = "currency", columnDefinition = "CHAR(3)", length = 3)
	private String currency="INR";
	private String strategy; private String notes;
	@Column(name="external_provider") private String externalProvider;
	@Column(name="external_transaction_id") private String externalTransactionId;
	public UUID getId(){return id;} public InvestmentAccount getAccount(){return account;} public void setAccount(InvestmentAccount v){account=v;}
	public Instrument getInstrument(){return instrument;} public void setInstrument(Instrument v){instrument=v;}
	public TransactionType getTransactionType(){return transactionType;} public void setTransactionType(TransactionType v){transactionType=v;}
	public LocalDate getTradeDate(){return tradeDate;} public void setTradeDate(LocalDate v){tradeDate=v;}
	public BigDecimal getQuantity(){return quantity;} public void setQuantity(BigDecimal v){quantity=v;}
	public BigDecimal getUnitPrice(){return unitPrice;} public void setUnitPrice(BigDecimal v){unitPrice=v;}
	public BigDecimal getFees(){return fees;} public void setFees(BigDecimal v){fees=v;}
	public BigDecimal getTaxes(){return taxes;} public void setTaxes(BigDecimal v){taxes=v;}
	public String getCurrency(){return currency;} public void setCurrency(String v){currency=v;}
	public String getStrategy(){return strategy;} public void setStrategy(String v){strategy=v;}
	public String getNotes(){return notes;} public void setNotes(String v){notes=v;}
}
