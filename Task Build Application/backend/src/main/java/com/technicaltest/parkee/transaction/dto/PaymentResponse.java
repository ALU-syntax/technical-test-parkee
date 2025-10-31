package com.technicaltest.parkee.transaction.dto;

// PaymentResponse.java

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record PaymentResponse(
        Long transactionId,
        Long ticketId,
        LocalDateTime checkOut,
        BigDecimal total
) {}
