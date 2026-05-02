package com.alleystreet.api.products;

public record ProductDto(
  long id,
  String name,
  String category,
  double price,
  String image,
  String description,
  Integer colors,
  String badge
) {}
