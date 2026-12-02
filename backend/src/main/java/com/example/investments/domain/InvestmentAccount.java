package com.example.investments.domain;

import jakarta.persistence.*; 
import java.util.UUID;

@Entity @Table(name="investment_account")
public class InvestmentAccount {
	@Id @GeneratedValue(strategy=GenerationType.UUID) private UUID id;
	@Column(name="owner_id",nullable=false) private String ownerId="local-user";
	@Column(nullable=false) private String name;
	@Column(nullable=false) private String broker;
	@Column(name="account_reference") private String accountReference;
	@Column(name = "currency", columnDefinition = "CHAR(3)", length = 3)
	private String currency="INR";
	public UUID getId(){return id;} public String getName(){return name;} public void setName(String v){name=v;}
	public String getBroker(){return broker;} public void setBroker(String v){broker=v;}
	public String getAccountReference(){return accountReference;} public void setAccountReference(String v){accountReference=v;}
	public String getCurrency(){return currency;} public void setCurrency(String v){currency=v;}
}
