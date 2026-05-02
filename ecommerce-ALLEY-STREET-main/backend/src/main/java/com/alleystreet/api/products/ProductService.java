package com.alleystreet.api.products;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class ProductService {
  private final ProductRepository repo;

  public ProductService(ProductRepository repo) {
    this.repo = repo;
  }

  public List<ProductDto> getAll() {
    return repo.findAll(Sort.by(Sort.Direction.DESC, "id"))
      .stream()
      .map(ProductService::toDto)
      .toList();
  }

  public Optional<ProductDto> getById(long id) {
    return repo.findById(id).map(ProductService::toDto);
  }

  public ProductDto create(CreateProductRequest req) {
    var entity = new ProductEntity();
    entity.setName(req.name());
    entity.setCategory(req.category());
    entity.setPrice(req.price());
    entity.setImage(req.image());
    entity.setDescription(req.description());
    entity.setColors(req.colors());
    entity.setBadge(req.badge());

    var saved = repo.save(entity);
    return toDto(saved);
  }

  public Optional<ProductDto> update(long id, UpdateProductRequest req) {
    var entity = repo.findById(id).orElse(null);
    if (entity == null) return Optional.empty();

    entity.setName(req.name());
    entity.setCategory(req.category());
    entity.setPrice(req.price());
    entity.setImage(req.image());
    entity.setDescription(req.description());
    entity.setColors(req.colors());
    entity.setBadge(req.badge());

    var saved = repo.save(entity);
    return Optional.of(toDto(saved));
  }

  public boolean delete(long id) {
    if (!repo.existsById(id)) return false;
    repo.deleteById(id);
    return true;
  }

  private static ProductDto toDto(ProductEntity entity) {
    return new ProductDto(
      entity.getId(),
      entity.getName(),
      entity.getCategory(),
      entity.getPrice(),
      entity.getImage(),
      entity.getDescription(),
      entity.getColors(),
      entity.getBadge()
    );
  }
}
