package com.technicaltest.parkee.ticket.dto;

import com.technicaltest.parkee.ticket.Ticket;

public record TicketRes(
        Long id,
        String platNomor,
        Long vehicleTypeId,
        String checkIn,
        String checkOut,
        String entryPhoto
) {
    public static TicketRes from(Ticket t) {
        return new TicketRes(
                t.getId(),
                t.getPlatNomor(),
                t.getVehicleType() != null ? t.getVehicleType().getId() : null,
                t.getCheckIn() != null ? t.getCheckIn().toString() : null,
                t.getCheckOut() != null ? t.getCheckOut().toString() : null,
                t.getEntryPhoto()
        );
    }
}
