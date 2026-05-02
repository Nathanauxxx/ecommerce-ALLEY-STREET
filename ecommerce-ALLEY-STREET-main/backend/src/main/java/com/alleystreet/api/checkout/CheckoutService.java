package com.alleystreet.api.checkout;

import java.time.Instant;
import java.util.ArrayList;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.alleystreet.api.orders.OrderEntity;
import com.alleystreet.api.orders.OrderItemEntity;
import com.alleystreet.api.orders.OrderItemRepository;
import com.alleystreet.api.orders.OrderRepository;
import com.alleystreet.api.products.ProductService;

@Service
public class CheckoutService {
  private final ProductService productService;
  private final OrderRepository orderRepo;
  private final OrderItemRepository orderItemRepo;

  public CheckoutService(ProductService productService, OrderRepository orderRepo, OrderItemRepository orderItemRepo) {
    this.productService = productService;
    this.orderRepo = orderRepo;
    this.orderItemRepo = orderItemRepo;
  }

  @Transactional
  public CheckoutResponse checkout(CheckoutRequest req) {
    double total = 0;

    var itemEntities = new ArrayList<OrderItemEntity>();

    for (var item : req.items()) {
      var product = productService.getById(item.productId()).orElse(null);
      if (product == null) {
        throw new ProductNotFoundException(item.productId());
      }

      double unitPrice = product.price();
      double lineTotal = unitPrice * item.quantity();
      total += lineTotal;

      var itemEntity = new OrderItemEntity();
      itemEntity.setProductId(item.productId());
      itemEntity.setQuantity(item.quantity());
      itemEntity.setUnitPrice(unitPrice);
      itemEntity.setLineTotal(lineTotal);
      itemEntities.add(itemEntity);
    }

    String orderId = "AS-" + Instant.now().toEpochMilli() + "-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

    var order = new OrderEntity();
    order.setOrderId(orderId);
    order.setCreatedAt(Instant.now());
    order.setTotal(total);
    order.setPaymentMethod(req.paymentMethod());
    order.setCustomerFullName(req.customer().fullName());
    order.setCustomerEmail(req.customer().email());
    order.setCustomerPhone(req.customer().phone());
    order.setAddressCep(req.address().cep());
    order.setAddressStreet(req.address().street());
    order.setAddressNumber(req.address().number());
    order.setAddressComplement(req.address().complement());
    order.setAddressNeighborhood(req.address().neighborhood());
    order.setAddressCity(req.address().city());
    order.setAddressState(req.address().state());

    orderRepo.save(order);

    for (var itemEntity : itemEntities) {
      itemEntity.setOrder(order);
    }
    orderItemRepo.saveAll(itemEntities);

    return new CheckoutResponse(orderId, total);
  }
}
