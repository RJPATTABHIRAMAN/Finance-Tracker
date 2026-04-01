package com.finance.service;

import com.finance.dto.DashboardResponse;
import com.finance.entity.User;
import com.finance.repository.TransactionRepository;
import com.finance.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;

    public DashboardResponse getSummary(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        LocalDate now = LocalDate.now();
        int month = now.getMonthValue();
        int year = now.getYear();

        BigDecimal totalIncome = transactionRepository.getTotalIncome(user.getId());
        BigDecimal totalExpense = transactionRepository.getTotalExpense(user.getId());
        BigDecimal monthlyIncome = transactionRepository.getMonthlyIncome(user.getId(), month, year);
        BigDecimal monthlyExpense = transactionRepository.getMonthlyExpense(user.getId(), month, year);

        if (totalIncome == null) totalIncome = BigDecimal.ZERO;
        if (totalExpense == null) totalExpense = BigDecimal.ZERO;
        if (monthlyIncome == null) monthlyIncome = BigDecimal.ZERO;
        if (monthlyExpense == null) monthlyExpense = BigDecimal.ZERO;

        BigDecimal totalBalance = totalIncome.subtract(totalExpense);

        return DashboardResponse.builder()
                .totalBalance(totalBalance)
                .monthlyIncome(monthlyIncome)
                .monthlyExpense(monthlyExpense)
                .build();
    }

    public List<DashboardResponse.CategorySpending> getSpendingByCategory(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Object[]> results = transactionRepository.getSpendingByCategory(user.getId());

        return results.stream()
                .map(row -> DashboardResponse.CategorySpending.builder()
                        .category((String) row[0])
                        .color((String) row[1])
                        .amount((BigDecimal) row[2])
                        .build())
                .collect(Collectors.toList());
    }
}
