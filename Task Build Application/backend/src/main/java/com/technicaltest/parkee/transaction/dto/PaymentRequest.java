package com.technicaltest.parkee.transaction.dto;

import java.math.BigDecimal;
import java.math.BigDecimal;

public record PaymentRequest(
        Long ticketId,
        Long paymentMethodId,
        BigDecimal total,           // boleh null jika ingin dihitung di server
        Long voucherId,             // opsional
        BigDecimal voucherNominal   // opsional, override nilai voucher
) {}
