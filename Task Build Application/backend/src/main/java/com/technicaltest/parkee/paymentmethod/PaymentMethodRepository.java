package com.technicaltest.parkee.paymentmethod;

import com.technicaltest.parkee.ticket.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentMethodRepository extends JpaRepository<PaymentMethod, Long> {
}
