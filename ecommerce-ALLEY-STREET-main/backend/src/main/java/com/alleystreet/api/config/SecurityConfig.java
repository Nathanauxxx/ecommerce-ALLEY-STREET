package com.alleystreet.api.config;

import static org.springframework.http.HttpMethod.DELETE;
import static org.springframework.http.HttpMethod.GET;
import static org.springframework.http.HttpMethod.OPTIONS;
import static org.springframework.http.HttpMethod.POST;
import static org.springframework.http.HttpMethod.PUT;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {
  @Bean
  public InMemoryUserDetailsManager users(
    @Value("${alley.admin.username:admin}") String username,
    @Value("${alley.admin.password:admin123}") String password
  ) {
    UserDetails admin = User
      .withUsername(username)
      .password("{noop}" + password)
      .roles("ADMIN")
      .build();

    return new InMemoryUserDetailsManager(admin);
  }

  @Bean
  public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http
      .csrf(csrf -> csrf.disable())
      .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
      .httpBasic(Customizer.withDefaults())
      .authorizeHttpRequests(auth -> auth
        .requestMatchers(OPTIONS, "/**").permitAll()

        // Public endpoints
        .requestMatchers(GET, "/api/products/**").permitAll()
        .requestMatchers(POST, "/api/checkout").permitAll()
        .requestMatchers(GET, "/actuator/health").permitAll()

        // Admin-only endpoints
        .requestMatchers(POST, "/api/products/**").hasRole("ADMIN")
        .requestMatchers(PUT, "/api/products/**").hasRole("ADMIN")
        .requestMatchers(DELETE, "/api/products/**").hasRole("ADMIN")
        .requestMatchers("/api/orders/**").hasRole("ADMIN")

        // Default
        .anyRequest().denyAll()
      );

    return http.build();
  }
}
