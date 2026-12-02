package com.example.investments.config;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
@Configuration
public class SecurityConfig {
 @Bean SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
  return http.csrf(csrf -> csrf.disable())
    .authorizeHttpRequests(auth -> auth.requestMatchers("/api/health").permitAll().anyRequest().permitAll())
//    .oauth2Login(Customizer.withDefaults())
    .build();
 }
}
// DEVELOPMENT ONLY: endpoints are open. Replace with authenticated JWT/session principal and owner scoping before deployment.
