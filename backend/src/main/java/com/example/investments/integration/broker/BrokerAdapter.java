package com.example.investments.integration.broker;
import java.time.Instant; import java.util.*;
/** Provider boundary: implement read-only sync here; normalize provider data into the common ledger. */
public interface BrokerAdapter {
 String providerKey();
 List<BrokerHolding> fetchHoldings(String encryptedCredentialRef);
 List<BrokerTrade> fetchTrades(String encryptedCredentialRef, Instant since);
 record BrokerHolding(String symbol,String name,String assetClass,String isin,String currency,String quantity,String averagePrice,String lastPrice){}
 record BrokerTrade(String providerTradeId,String symbol,String side,String tradeDate,String quantity,String price,String fees,String currency){}
}
