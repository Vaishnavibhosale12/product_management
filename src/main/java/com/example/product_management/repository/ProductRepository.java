package com.example.product_management.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.product_management.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {
	 List<Product> findByProductNameContainingIgnoreCase(
	            String productName
	    );
}