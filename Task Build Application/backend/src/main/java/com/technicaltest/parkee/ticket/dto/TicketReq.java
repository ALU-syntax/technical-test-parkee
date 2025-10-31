package com.technicaltest.parkee.ticket.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record TicketReq(
        @NotBlank String platNomor,
        @NotNull @Positive Long vehicleTypeId,
        String entryPhoto // opsional: URL/path
//        @NotNull @RequestPart("file") MultipartFile file
) {}
