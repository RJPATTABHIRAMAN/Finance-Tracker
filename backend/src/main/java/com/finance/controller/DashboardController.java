package com.finance.controller;

import com.finance.dto.DashboardResponse;
import com.finance.service.DashboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@Tag(name = "Dashboard", description = "Dashboard summary and analytics")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/summary")
    @Operation(summary = "Get total balance, monthly income, and monthly expenses")
    public ResponseEntity<DashboardResponse> getSummary(Authentication authentication) {
        return ResponseEntity.ok(dashboardService.getSummary(authentication.getName()));
    }

    @GetMapping("/spending-by-category")
    @Operation(summary = "Get spending aggregated by category for pie chart")
    public ResponseEntity<List<DashboardResponse.CategorySpending>> getSpendingByCategory(
            Authentication authentication) {
        return ResponseEntity.ok(dashboardService.getSpendingByCategory(authentication.getName()));
    }
}
