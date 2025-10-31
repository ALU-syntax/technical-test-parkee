package com.technicaltest.parkee.ticket;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface TicketRepository extends JpaRepository<Ticket, Long> {
    boolean existsByPlatNomorIgnoreCaseAndCheckOutIsNull(String platNomor);

    Optional<Ticket> findById(Long id);

    @Query("SELECT t FROM Ticket t WHERE t.platNomor = :platNomor AND t.checkOut IS NULL")
    Optional<Ticket> findActiveTicketByPlatNomor(String platNomor);

}