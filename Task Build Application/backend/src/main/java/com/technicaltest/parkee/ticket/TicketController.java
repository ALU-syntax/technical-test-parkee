package com.technicaltest.parkee.ticket;

import com.technicaltest.parkee.ticket.dto.TicketReq;
import com.technicaltest.parkee.ticket.dto.TicketRes;
import com.technicaltest.parkee.ticket.dto.UploadResponse;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.core.io.Resource;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Optional;

@RestController
@RequestMapping("/tickets")
public class TicketController {

    private final TicketService service;
    private final FileStorageService fileStorage;



    public TicketController(TicketService service, FileStorageService fileStorage) {
        this.service = service;
        this.fileStorage = fileStorage;
    }

    /**
     * Check-in kendaraan (buat tiket masuk).
     * - Body: { platNomor, vehicleTypeId, entryPhoto? }
     * - 201 Created ketika sukses
     * - 409 Conflict jika plat yang sama masih punya tiket aktif (belum checkout)
     */
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<TicketRes> upload(
            @RequestPart("file") MultipartFile file,
            @RequestParam(value = "platnomor", required = true) String platNomor,
            @RequestParam(value = "vehicletype", required = true) Long vehicleTypeId
    )throws IOException {

        // Validasi file dasar
        if (file.isEmpty()) throw new IllegalArgumentException("Entry image is required");
        if (file.getContentType() == null || !file.getContentType().startsWith("image/")) {
            throw new IllegalArgumentException("Invalid image type");
        }
        if (file.getSize() > 10 * 1024 * 1024) { // 10MB
            throw new IllegalArgumentException("Image too large");
        }

//         Simpan file → dapatkan URL publik
        UploadResponse uploadResponse = fileStorage.store(file);

//         Teruskan ke service dengan URL (bukan file)
        TicketReq req = new TicketReq(platNomor, vehicleTypeId, uploadResponse.url());
        Ticket t = service.checkIn(req);

        TicketRes res = TicketRes.from(t);
//        return TicketRes.from(t);
        return ResponseEntity.status(HttpStatus.CREATED).body(res);
    }

    // GET /api/tickets/active?plat_nomor=B1234XYZ
    @GetMapping("/active")
    public ResponseEntity<?> getActiveTicket(@RequestParam("plat_nomor") String platNomor) {
        Optional<Ticket> ticket = service.findActiveTicket(platNomor.trim().toUpperCase());

        System.out.println(ResponseEntity.ok(ticket.get()));
        if (ticket.isPresent()) {
            return ResponseEntity.ok(ticket.get());
        } else {
            return ResponseEntity.status(404).body("No active ticket found for this plate number");
        }
    }

    @CrossOrigin("*")
    @GetMapping("/files/{filename:.+}")
    public ResponseEntity<Resource> getFile(@PathVariable String filename) throws MalformedURLException {
        Resource file = fileStorage.loadAsResource(filename);

        // deteksi content type berdasarkan ekstensi file
        String contentType = "application/octet-stream";
        try {
            Path path = file.getFile().toPath();
            contentType = Files.probeContentType(path);
        } catch (IOException ignored) {}

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType != null ? contentType : "application/octet-stream"))
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + file.getFilename() + "\"")
                .body(file);
    }

}