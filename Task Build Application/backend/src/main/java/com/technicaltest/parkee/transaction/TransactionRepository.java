package com.technicaltest.parkee.transaction;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    boolean existsByTicket_Id(Long ticketId);
    Optional<Transaction> findByTicket_Id(Long ticketId);
    @Query("""
        SELECT COUNT(t.id)
        FROM Transaction t
        WHERE t.ticket.platNomor = :platNomor
    """)
    long countByPlatNomor(@Param("platNomor") String platNomor);
}
