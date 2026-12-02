package com.example.investments.domain;

import jakarta.persistence.*; 
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity @Table(name="instrument")
public class Instrument {
	@Id @GeneratedValue(strategy=GenerationType.UUID) private UUID id;
	@Column(name="owner_id",nullable=false) private String ownerId="local-user";
	private String symbol; 
	@Column(nullable=false) private String name;
	@Enumerated(EnumType.STRING) 
	@Column(name="asset_class",nullable=false) private AssetClass assetClass;
	private String exchange; 
	private String isin;
	@Column(name = "currency", columnDefinition = "CHAR(3)", length = 3)
	private String currency = "INR";
	@Column(name="latest_price") private BigDecimal latestPrice;
	@Column(name="price_as_of") private Timestamp priceAsOf;
	public UUID getId(){return id;} public String getSymbol(){return symbol;} public void setSymbol(String v){symbol=v;}
	public String getName(){return name;} public void setName(String v){name=v;}
	public AssetClass getAssetClass(){return assetClass;} public void setAssetClass(AssetClass v){assetClass=v;}
	public String getExchange(){return exchange;} public void setExchange(String v){exchange=v;}
	public String getIsin(){return isin;} public void setIsin(String v){isin=v;}
	public String getCurrency(){return currency;} public void setCurrency(String v){currency=v;}
	public BigDecimal getLatestPrice(){return latestPrice;} 
	public void setLatestPrice(BigDecimal v){latestPrice=v; priceAsOf=Timestamp.valueOf(LocalDateTime.now());}
	public Timestamp getPriceAsOf(){return priceAsOf;}
}
