package com.technicaltest.parkee.transaction.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record TransactionRes(
        Long transactionId,
        Long ticketId,
        LocalDateTime checkOut,
        BigDecimal total
) {}
