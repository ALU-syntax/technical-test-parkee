package com.technicaltest.parkee.ticket;

import com.technicaltest.parkee.ticket.dto.TicketReq;
import com.technicaltest.parkee.transaction.TransactionRepository;
import com.technicaltest.parkee.vehicletype.VehicleType;
import com.technicaltest.parkee.vehicletype.VehicleTypeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.nio.file.*;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class TicketService {
    private final TicketRepository repo;
    private final VehicleTypeRepository vehicleTypeRepo;
    private final TransactionRepository transactionRepository;


    public TicketService(TicketRepository repo, VehicleTypeRepository vehicleTypeRepo, TransactionRepository transactionRepository) throws IOException {
        this.repo = repo;
        this.vehicleTypeRepo = vehicleTypeRepo;
        this.transactionRepository = transactionRepository;
    }

    private String normalizePlate(String p) {
        if (p == null) return "";
        return p.trim().toUpperCase().replaceAll("\\s+", " ");
    }

    @Transactional
    public Ticket checkIn(TicketReq req) {
        String plate = normalizePlate(req.platNomor());
        if (repo.existsByPlatNomorIgnoreCaseAndCheckOutIsNull(plate)) {
            throw new PlateActiveException("Plate already has an active ticket");
        }

        VehicleType vt = vehicleTypeRepo.findById(req.vehicleTypeId())
                .orElseThrow(() -> new FileSystemNotFoundException("Vehicle type not found"));

        Ticket t = new Ticket();
        t.setPlatNomor(plate);
        t.setVehicleType(vt);
        t.setCheckIn(LocalDateTime.now());
        t.setEntryPhoto(req.entryPhoto()); // <- URL yang kita kirim dari controller
        return repo.save(t);
    }

    public static class PlateActiveException extends RuntimeException {
        public PlateActiveException(String message) { super(message); }
    }

    public Optional<Ticket> findActiveTicket(String platNomor) {
        return repo.findActiveTicketByPlatNomor(platNomor);
    }

}