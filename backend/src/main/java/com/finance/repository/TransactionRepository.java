package com.finance.repository;

import com.finance.entity.Transaction;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    @Query("SELECT t FROM Transaction t WHERE t.user.id = :userId " +
           "AND (:search IS NULL OR LOWER(t.note) LIKE LOWER(CONCAT('%', :search, '%'))) " +
           "AND (:categoryId IS NULL OR t.category.id = :categoryId) " +
           "AND (:type IS NULL OR t.type = :type) " +
           "AND (:startDate IS NULL OR t.date >= :startDate) " +
           "AND (:endDate IS NULL OR t.date <= :endDate)")
    Page<Transaction> findByUserWithFilters(
            @Param("userId") Long userId,
            @Param("search") String search,
            @Param("categoryId") Long categoryId,
            @Param("type") Transaction.TransactionType type,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            Pageable pageable
    );

    @Query("SELECT SUM(CASE WHEN t.type = 'INCOME' THEN t.amount ELSE 0 END) FROM Transaction t WHERE t.user.id = :userId")
    BigDecimal getTotalIncome(@Param("userId") Long userId);

    @Query("SELECT SUM(CASE WHEN t.type = 'EXPENSE' THEN t.amount ELSE 0 END) FROM Transaction t WHERE t.user.id = :userId")
    BigDecimal getTotalExpense(@Param("userId") Long userId);

    @Query("SELECT SUM(CASE WHEN t.type = 'INCOME' THEN t.amount ELSE 0 END) FROM Transaction t " +
           "WHERE t.user.id = :userId AND MONTH(t.date) = :month AND YEAR(t.date) = :year")
    BigDecimal getMonthlyIncome(@Param("userId") Long userId, @Param("month") int month, @Param("year") int year);

    @Query("SELECT SUM(CASE WHEN t.type = 'EXPENSE' THEN t.amount ELSE 0 END) FROM Transaction t " +
           "WHERE t.user.id = :userId AND MONTH(t.date) = :month AND YEAR(t.date) = :year")
    BigDecimal getMonthlyExpense(@Param("userId") Long userId, @Param("month") int month, @Param("year") int year);

    @Query("SELECT t.category.name, t.category.color, SUM(t.amount) FROM Transaction t " +
           "WHERE t.user.id = :userId AND t.type = 'EXPENSE' " +
           "GROUP BY t.category.name, t.category.color")
    List<Object[]> getSpendingByCategory(@Param("userId") Long userId);

    List<Transaction> findByUserId(Long userId);
}
