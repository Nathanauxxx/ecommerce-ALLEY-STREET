package com.alleystreet.api.orders;

import java.time.Instant;
import java.util.List;

public record OrderDto(
  String orderId,
  Instant createdAt,
  double total,
  String paymentMethod,
  Customer customer,
  Address address,
  List<Item> items
) {
  public record Customer(String fullName, String email, String phone) {}

  public record Address(
    String cep,
    String street,
    String number,
    String complement,
    String neighborhood,
    String city,
    String state
  ) {}

  public record Item(Long productId, int quantity, double unitPrice, double lineTotal) {}
}
