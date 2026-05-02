package com.alleystreet.api.products;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record UpdateProductRequest(
  @NotBlank String name,
  @NotBlank String category,
  @NotNull @Min(0) Double price,
  @NotBlank String image,
  @NotBlank String description,
  Integer colors,
  String badge
) {}
