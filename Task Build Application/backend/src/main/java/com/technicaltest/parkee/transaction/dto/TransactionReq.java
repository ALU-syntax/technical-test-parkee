package com.technicaltest.parkee.transaction.dto;

import java.math.BigDecimal;

public record TransactionReq(
        Long ticketId,
        Long paymentMethodId,
        BigDecimal total,           // boleh null jika ingin dihitung di server
        Long voucherId,             // opsional
        BigDecimal voucherNominal   // opsional, override nilai voucher
) {}
