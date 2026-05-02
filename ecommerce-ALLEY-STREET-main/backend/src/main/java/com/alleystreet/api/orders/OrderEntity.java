package com.alleystreet.api.orders;

import java.time.Instant;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "orders")
public class OrderEntity {
  @Id
  @Column(length = 64)
  private String orderId;

  @Column(nullable = false)
  private Instant createdAt;

  @Column(nullable = false)
  private double total;

  @Column(nullable = false)
  private String paymentMethod;

  // Customer
  @Column(nullable = false)
  private String customerFullName;

  @Column(nullable = false)
  private String customerEmail;

  @Column(nullable = false)
  private String customerPhone;

  // Address
  @Column(nullable = false)
  private String addressCep;

  @Column(nullable = false)
  private String addressStreet;

  @Column(nullable = false)
  private String addressNumber;

  private String addressComplement;

  @Column(nullable = false)
  private String addressNeighborhood;

  @Column(nullable = false)
  private String addressCity;

  @Column(nullable = false)
  private String addressState;

  public String getOrderId() {
    return orderId;
  }

  public void setOrderId(String orderId) {
    this.orderId = orderId;
  }

  public Instant getCreatedAt() {
    return createdAt;
  }

  public void setCreatedAt(Instant createdAt) {
    this.createdAt = createdAt;
  }

  public double getTotal() {
    return total;
  }

  public void setTotal(double total) {
    this.total = total;
  }

  public String getPaymentMethod() {
    return paymentMethod;
  }

  public void setPaymentMethod(String paymentMethod) {
    this.paymentMethod = paymentMethod;
  }

  public String getCustomerFullName() {
    return customerFullName;
  }

  public void setCustomerFullName(String customerFullName) {
    this.customerFullName = customerFullName;
  }

  public String getCustomerEmail() {
    return customerEmail;
  }

  public void setCustomerEmail(String customerEmail) {
    this.customerEmail = customerEmail;
  }

  public String getCustomerPhone() {
    return customerPhone;
  }

  public void setCustomerPhone(String customerPhone) {
    this.customerPhone = customerPhone;
  }

  public String getAddressCep() {
    return addressCep;
  }

  public void setAddressCep(String addressCep) {
    this.addressCep = addressCep;
  }

  public String getAddressStreet() {
    return addressStreet;
  }

  public void setAddressStreet(String addressStreet) {
    this.addressStreet = addressStreet;
  }

  public String getAddressNumber() {
    return addressNumber;
  }

  public void setAddressNumber(String addressNumber) {
    this.addressNumber = addressNumber;
  }

  public String getAddressComplement() {
    return addressComplement;
  }

  public void setAddressComplement(String addressComplement) {
    this.addressComplement = addressComplement;
  }

  public String getAddressNeighborhood() {
    return addressNeighborhood;
  }

  public void setAddressNeighborhood(String addressNeighborhood) {
    this.addressNeighborhood = addressNeighborhood;
  }

  public String getAddressCity() {
    return addressCity;
  }

  public void setAddressCity(String addressCity) {
    this.addressCity = addressCity;
  }

  public String getAddressState() {
    return addressState;
  }

  public void setAddressState(String addressState) {
    this.addressState = addressState;
  }
}
