package com.alleystreet.api.checkout;

public record CheckoutResponse(
  String orderId,
  double total
) {}
