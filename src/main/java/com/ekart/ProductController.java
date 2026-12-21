
package com.ekart;

import java.util.Arrays;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ProductController {

    @GetMapping("/api/products")
    public List<Product> getProducts() {

        return Arrays.asList(
            new Product(
                1,
                "Vitamin C Face Serum",
                "Brightens skin and helps improve skin texture.",
                599
            ),
            new Product(
                2,
                "Gentle Face Wash",
                "Gently cleanses skin and removes daily impurities.",
                349
            ),
            new Product(
                3,
                "Hydrating Moisturizer",
                "Provides daily hydration and keeps skin soft.",
                499
            ),
            new Product(
                4,
                "SPF 50 Sunscreen",
                "Helps protect skin from harmful UV rays.",
                449
            )
        );
    }
}
