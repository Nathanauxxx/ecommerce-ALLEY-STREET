package com.alleystreet.api.products;

import java.net.URI;
import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/products")
public class ProductController {
  private final ProductService productService;

  public ProductController(ProductService productService) {
    this.productService = productService;
  }

  @GetMapping
  public List<ProductDto> getAll() {
    return productService.getAll();
  }

  @GetMapping("/{id}")
  public ResponseEntity<ProductDto> getById(@PathVariable long id) {
    return productService.getById(id)
      .map(ResponseEntity::ok)
      .orElseGet(() -> ResponseEntity.notFound().build());
  }

  @PostMapping
  public ResponseEntity<ProductDto> create(@Valid @RequestBody CreateProductRequest req) {
    var created = productService.create(req);
    return ResponseEntity
      .created(URI.create("/api/products/" + created.id()))
      .body(created);
  }

  @PutMapping("/{id}")
  public ResponseEntity<ProductDto> update(@PathVariable long id, @Valid @RequestBody UpdateProductRequest req) {
    return productService.update(id, req)
      .map(ResponseEntity::ok)
      .orElseGet(() -> ResponseEntity.notFound().build());
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable long id) {
    boolean deleted = productService.delete(id);
    if (!deleted) {
      return ResponseEntity.notFound().build();
    }
    return ResponseEntity.noContent().build();
  }
}
