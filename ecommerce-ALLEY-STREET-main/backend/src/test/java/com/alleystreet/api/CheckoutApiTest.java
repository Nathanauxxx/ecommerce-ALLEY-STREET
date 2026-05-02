package com.alleystreet.api;

import static org.hamcrest.Matchers.closeTo;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.nio.charset.StandardCharsets;
import java.util.Base64;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import com.alleystreet.api.products.ProductEntity;
import com.alleystreet.api.products.ProductRepository;

@SpringBootTest
@AutoConfigureMockMvc
class CheckoutApiTest {
  @Autowired private MockMvc mvc;
  @Autowired private ProductRepository productRepo;

  @Test
  void checkoutCreatesOrderAndReturnsOrderId() throws Exception {
    var product = new ProductEntity();
    product.setName("Produto Teste");
    product.setCategory("Teste");
    product.setPrice(10.0);
    product.setImage("https://example.com/img.png");
    product.setDescription("Desc");
    product.setColors(1);
    product.setBadge(null);
    product = productRepo.save(product);

    String body = "{" +
      "\"customer\":{\"fullName\":\"Fulano\",\"email\":\"f@x.com\",\"phone\":\"11999999999\"}," +
      "\"address\":{\"cep\":\"01001-000\",\"street\":\"Rua A\",\"number\":\"10\",\"complement\":\"\",\"neighborhood\":\"Centro\",\"city\":\"SP\",\"state\":\"SP\"}," +
      "\"paymentMethod\":\"pix\"," +
      "\"items\":[{\"productId\":" + product.getId() + ",\"quantity\":2}]" +
    "}";

    var result = mvc.perform(post("/api/checkout")
        .contentType(MediaType.APPLICATION_JSON)
        .content(body))
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.orderId").isString())
      .andExpect(jsonPath("$.total").value(closeTo(20.0, 0.0001)))
      .andReturn();

    String json = result.getResponse().getContentAsString();
    String orderId = json.replaceAll(".*\\\"orderId\\\"\\s*:\\s*\\\"([^\\\"]+)\\\".*", "$1");

  String basic = Base64.getEncoder().encodeToString("admin:admin123".getBytes(StandardCharsets.UTF_8));

  mvc.perform(get("/api/orders/" + orderId)
    .header("Authorization", "Basic " + basic))
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.orderId").value(orderId))
      .andExpect(jsonPath("$.total").value(closeTo(20.0, 0.0001)));
  }

  @Test
  void checkoutMissingProductReturns400() throws Exception {
    String body = "{" +
      "\"customer\":{\"fullName\":\"Fulano\",\"email\":\"f@x.com\",\"phone\":\"11999999999\"}," +
      "\"address\":{\"cep\":\"01001-000\",\"street\":\"Rua A\",\"number\":\"10\",\"complement\":\"\",\"neighborhood\":\"Centro\",\"city\":\"SP\",\"state\":\"SP\"}," +
      "\"paymentMethod\":\"pix\"," +
      "\"items\":[{\"productId\":999999,\"quantity\":1}]" +
    "}";

    mvc.perform(post("/api/checkout")
        .contentType(MediaType.APPLICATION_JSON)
        .content(body))
      .andExpect(status().isBadRequest())
      .andExpect(jsonPath("$.error").value("product_not_found"));
  }
}
