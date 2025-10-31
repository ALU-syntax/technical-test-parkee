package com.technicaltest.parkee.transaction;

import com.technicaltest.parkee.paymentmethod.PaymentMethod;
import com.technicaltest.parkee.paymentmethod.PaymentMethodRepository;
import com.technicaltest.parkee.ticket.FileStorageService;
import com.technicaltest.parkee.ticket.Ticket;
import com.technicaltest.parkee.ticket.TicketRepository;
import com.technicaltest.parkee.ticket.TicketService;
import com.technicaltest.parkee.transaction.dto.PaymentRequest;
import com.technicaltest.parkee.transaction.dto.PaymentResponse;
import com.technicaltest.parkee.voucher.Voucher;
import com.technicaltest.parkee.voucher.VoucherRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;

@Service
public class TransactionService {

    private final TicketRepository ticketRepo;
    private final TransactionRepository txRepo;
    private final PaymentMethodRepository pmRepo;

    private final VoucherRepository voucherRepo;
    private final FileStorageService storage;

    private static final ZoneId ZONE = ZoneId.of("Asia/Jakarta");


    public TransactionService(TransactionRepository transactionRepository,
                              PaymentMethodRepository paymentMethodRepository,
                              VoucherRepository voucherRepository,
                              TicketRepository ticketRepository,
                              FileStorageService service
                              ) {
        this.ticketRepo = ticketRepository;
        this.txRepo = transactionRepository;
        this.pmRepo = paymentMethodRepository;
        this.voucherRepo = voucherRepository;
        this.storage = service;
    }

    public long getVisitCount(String platNomor) {
        return txRepo.countByPlatNomor(platNomor);
    }

    /**
     * Proses bayar dengan JSON (tanpa foto).
     */
    @Transactional
    public PaymentResponse payJson(PaymentRequest req) {
        return doPay(req, null);
    }


    /**
     * Proses bayar dengan multipart (dengan foto keluar).
     */
    @Transactional
    public PaymentResponse payMultipart(PaymentRequest req, MultipartFile exitPhoto) {
        return doPay(req, exitPhoto);
    }

    private PaymentResponse doPay(PaymentRequest req, MultipartFile exitPhoto) {
        if (req.ticketId() == null || req.paymentMethodId() == null) {
            throw new IllegalArgumentException("ticketId dan paymentMethodId wajib diisi");
        }

        // Ambil ticket
        Ticket ticket = ticketRepo.findById(req.ticketId())
                .orElseThrow(() -> new EntityNotFoundException("Ticket tidak ditemukan"));

        // Cegah double payment
        if (txRepo.existsByTicket_Id(ticket.getId())) {
            throw new IllegalStateException("Transaksi untuk ticket ini sudah ada");
        }

        // Ambil payment method (wajib)
        PaymentMethod pm = pmRepo.findById(req.paymentMethodId())
                .orElseThrow(() -> new EntityNotFoundException("Payment method tidak ditemukan"));

        // Ambil voucher (opsional)
        Voucher voucher = null;
        if (req.voucherId() != null) {
            voucher = voucherRepo.findById(req.voucherId())
                    .orElseThrow(() -> new EntityNotFoundException("Voucher tidak ditemukan"));
        }

        // Tentukan waktu checkout (Asia/Jakarta)
        LocalDateTime checkOut = LocalDateTime.now(ZONE).truncatedTo(ChronoUnit.SECONDS);

        // Hitung total (jika req.total == null)
        BigDecimal total = req.total();
        if (total == null) {
            // Contoh kalkulasi sederhana: Rp 3.000/jam untuk semua kendaraan (silakan ganti sesuai logic Anda)
            long minutes = ChronoUnit.MINUTES.between(ticket.getCheckIn(), checkOut);
            BigDecimal hours = BigDecimal.valueOf(Math.max(1, (minutes + 59) / 60)); // pembulatan jam ke atas
            total = BigDecimal.valueOf(3000).multiply(hours);
        }

        // Simpan exit photo (opsional)
        String exitPhotoName = null;
        try {
            if (exitPhoto != null && !exitPhoto.isEmpty()) {
                exitPhotoName = storage.store(exitPhoto).storedFilename();
            }
        } catch (Exception e) {
            throw new RuntimeException("Gagal menyimpan exit photo", e);
        }

        // Buat entity transaksi
        Transaction tx = new Transaction();
        tx.setTicket(ticket);
        tx.setPaymentMethod(pm);
        tx.setVoucher(voucher);
        tx.setVoucherNominal(req.voucherNominal());
        tx.setTotal(total);
        tx.setCreatedAt(LocalDateTime.now(ZONE).truncatedTo(ChronoUnit.SECONDS));
        tx.setExitPhoto(exitPhotoName);

        // Simpan transaksi
        txRepo.save(tx);

        // Update check_out di ticket
        ticket.setCheckOut(checkOut);
        ticketRepo.save(ticket);

        return new PaymentResponse(tx.getId(), ticket.getId(), ticket.getCheckOut(), tx.getTotal());
    }

}
