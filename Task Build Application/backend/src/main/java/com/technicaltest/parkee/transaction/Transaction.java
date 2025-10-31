package com.technicaltest.parkee.transaction;

import com.technicaltest.parkee.paymentmethod.PaymentMethod;
import com.technicaltest.parkee.ticket.Ticket;
import com.technicaltest.parkee.voucher.Voucher;
import jakarta.persistence.*;
import lombok.Getter; import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "`transaction`")
@Getter @Setter
public class Transaction {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Secara relasi konseptual 1:1 dengan Ticket (1 ticket hanya boleh 1 transaksi)
    @OneToOne
    @JoinColumn(name = "ticket_id", nullable = false, unique = true)
    private Ticket ticket;

    @ManyToOne(optional = false)
    @JoinColumn(name = "payment_method_id", nullable = false)
    private PaymentMethod paymentMethod;

    @ManyToOne
    @JoinColumn(name = "voucher_id")
    private Voucher voucher;

    @Column(name = "voucher_nominal", precision = 12, scale = 2)
    private BigDecimal voucherNominal;

    @Column(name = "total", nullable = false, precision = 12, scale = 2)
    private BigDecimal total;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt; // isi manual dengan now()

    @Column(name = "exit_photo")
    private String exitPhoto;
}

