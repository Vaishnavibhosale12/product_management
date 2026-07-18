package com.example.product_management.service;

import java.util.List;

import com.example.product_management.dto.ProductRequest;
import com.example.product_management.dto.ProductResponse;

public interface ProductService {

    ProductResponse addProduct(ProductRequest request);

    ProductResponse updateProduct(Long productId, ProductRequest request);
    
    ProductResponse searchProductById(Long productId);

    List<ProductResponse> searchProductByName(String productName);

    ProductResponse getProductById(Long productId);

    List<ProductResponse> getAllProducts();

    void deleteProduct(Long productId);
}