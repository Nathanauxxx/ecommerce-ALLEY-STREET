package com.alleystreet.api.common;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.alleystreet.api.checkout.ProductNotFoundException;

@RestControllerAdvice
public class ApiExceptionHandler {
  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<Map<String, Object>> handleValidation(MethodArgumentNotValidException ex) {
    Map<String, String> fields = new HashMap<>();
    for (var err : ex.getBindingResult().getFieldErrors()) {
      fields.put(err.getField(), err.getDefaultMessage());
    }

    Map<String, Object> body = new HashMap<>();
    body.put("error", "validation_error");
    body.put("fields", fields);

    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(body);
  }

  @ExceptionHandler(IllegalArgumentException.class)
  public ResponseEntity<Map<String, Object>> handleIllegalArgument(IllegalArgumentException ex) {
    Map<String, Object> body = new HashMap<>();
    body.put("error", "bad_request");
    body.put("message", ex.getMessage());
    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(body);
  }

  @ExceptionHandler(ProductNotFoundException.class)
  public ResponseEntity<Map<String, Object>> handleProductNotFound(ProductNotFoundException ex) {
    Map<String, Object> body = new HashMap<>();
    body.put("error", "product_not_found");
    body.put("message", ex.getMessage());
    body.put("productId", ex.getProductId());
    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(body);
  }
}
