package com.alleystreet.api.checkout;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

public record CheckoutRequest(
  @Valid @NotNull Customer customer,
  @Valid @NotNull Address address,
  @NotBlank String paymentMethod,
  @NotEmpty List<@Valid Item> items
) {
  public record Customer(
    @NotBlank String fullName,
    @NotBlank String email,
    @NotBlank String phone
  ) {}

  public record Address(
    @NotBlank String cep,
    @NotBlank String street,
    @NotBlank String number,
    String complement,
    @NotBlank String neighborhood,
    @NotBlank String city,
    @NotBlank String state
  ) {}

  public record Item(
    @NotNull Long productId,
    @NotNull @Min(1) Integer quantity
  ) {}
}
