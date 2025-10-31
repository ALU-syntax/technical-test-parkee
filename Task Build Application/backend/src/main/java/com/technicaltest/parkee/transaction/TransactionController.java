package com.technicaltest.parkee.transaction;

import com.technicaltest.parkee.transaction.dto.PaymentRequest;
import com.technicaltest.parkee.transaction.dto.PaymentResponse;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/transactions")
@CrossOrigin(origins = "*")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @GetMapping("/count")
    public ResponseEntity<?> getVisitCount(@RequestParam String platNomor) {
        long count = transactionService.getVisitCount(platNomor);
        return ResponseEntity.ok().body(
                new VisitCountResponse(platNomor, count)
        );
    }

    record VisitCountResponse(String platNomor, long totalKunjungan) {}



    // JSON
    @PostMapping(path = "/pay", consumes = MediaType.APPLICATION_JSON_VALUE)
    public PaymentResponse payJson(@RequestBody PaymentRequest req) {
        return transactionService.payJson(req);
    }

    // MULTIPART (dengan file foto keluar)
    @PostMapping(path = "/pay", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public PaymentResponse payMultipart(
            @RequestPart("payload") PaymentRequest req,
            @RequestPart(value = "exitPhoto", required = false) MultipartFile exitPhoto
    ) {
        return transactionService.payMultipart(req, exitPhoto);
    }
}
