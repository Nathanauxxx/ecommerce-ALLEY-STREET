package com.alleystreet.api.checkout;

public class ProductNotFoundException extends RuntimeException {
  private final long productId;

  public ProductNotFoundException(long productId) {
    super("Produto não encontrado: " + productId);
    this.productId = productId;
  }

  public long getProductId() {
    return productId;
  }
}
