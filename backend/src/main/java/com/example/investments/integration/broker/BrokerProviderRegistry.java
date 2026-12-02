package com.example.investments.integration.broker;
import org.springframework.stereotype.Component; import java.util.*;
@Component public class BrokerProviderRegistry {
 private final Map<String,BrokerAdapter> adapters;
 public BrokerProviderRegistry(List<BrokerAdapter> adapters){this.adapters=adapters.stream().collect(java.util.stream.Collectors.toUnmodifiableMap(BrokerAdapter::providerKey,a->a));}
 public Optional<BrokerAdapter> find(String provider){return Optional.ofNullable(adapters.get(provider.toLowerCase()));}
 public Set<String> configuredProviders(){return adapters.keySet();}
}
