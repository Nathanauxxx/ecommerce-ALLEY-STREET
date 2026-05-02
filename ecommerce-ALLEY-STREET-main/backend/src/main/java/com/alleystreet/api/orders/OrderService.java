package com.alleystreet.api.orders;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class OrderService {
  private final OrderRepository orderRepo;
  private final OrderItemRepository itemRepo;

  public OrderService(OrderRepository orderRepo, OrderItemRepository itemRepo) {
    this.orderRepo = orderRepo;
    this.itemRepo = itemRepo;
  }

  public Optional<OrderDto> getById(String orderId) {
    var order = orderRepo.findById(orderId).orElse(null);
    if (order == null) return Optional.empty();

    var items = itemRepo.findByOrder_OrderId(orderId).stream()
      .map(i -> new OrderDto.Item(i.getProductId(), i.getQuantity(), i.getUnitPrice(), i.getLineTotal()))
      .toList();

    return Optional.of(toDto(order, items));
  }

  public List<OrderDto> getAll() {
    return orderRepo.findAll(Sort.by(Sort.Direction.DESC, "createdAt"))
      .stream()
      .map(order -> {
        var items = itemRepo.findByOrder_OrderId(order.getOrderId()).stream()
          .map(i -> new OrderDto.Item(i.getProductId(), i.getQuantity(), i.getUnitPrice(), i.getLineTotal()))
          .toList();
        return toDto(order, items);
      })
      .toList();
  }

  private static OrderDto toDto(OrderEntity order, List<OrderDto.Item> items) {
    return new OrderDto(
      order.getOrderId(),
      order.getCreatedAt(),
      order.getTotal(),
      order.getPaymentMethod(),
      new OrderDto.Customer(order.getCustomerFullName(), order.getCustomerEmail(), order.getCustomerPhone()),
      new OrderDto.Address(
        order.getAddressCep(),
        order.getAddressStreet(),
        order.getAddressNumber(),
        order.getAddressComplement(),
        order.getAddressNeighborhood(),
        order.getAddressCity(),
        order.getAddressState()
      ),
      items
    );
  }
}
