package com.finance.config;

import com.finance.entity.Category;
import com.finance.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;

    @Override
    public void run(String... args) {
        if (categoryRepository.count() == 0) {
            List<Category> categories = List.of(
                Category.builder().name("Groceries").icon("shopping-cart").color("#10B981").build(),
                Category.builder().name("Transport").icon("car").color("#3B82F6").build(),
                Category.builder().name("Entertainment").icon("film").color("#8B5CF6").build(),
                Category.builder().name("Food & Dining").icon("utensils").color("#F59E0B").build(),
                Category.builder().name("Bills & Utilities").icon("zap").color("#EF4444").build(),
                Category.builder().name("Healthcare").icon("heart-pulse").color("#EC4899").build(),
                Category.builder().name("Shopping").icon("shopping-bag").color("#6366F1").build(),
                Category.builder().name("Salary").icon("briefcase").color("#14B8A6").build(),
                Category.builder().name("Freelance").icon("laptop").color("#06B6D4").build(),
                Category.builder().name("Other").icon("circle-dot").color("#6B7280").build()
            );

            categoryRepository.saveAll(categories);
            log.info("✅ Seeded {} default categories", categories.size());
        } else {
            log.info("📦 Categories already exist, skipping seed");
        }
    }
}
