package com.technicaltest.parkee.ticket;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.technicaltest.parkee.BaseEntity;
import com.technicaltest.parkee.vehicletype.VehicleType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "ticket")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Ticket extends BaseEntity {
    @Column(name = "plat_nomor", nullable = false, length = 20)
    private String platNomor;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vehicle_type_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private VehicleType vehicleType;

    @Column(name = "check_in", nullable = false)
    private LocalDateTime checkIn;

    @Column(name = "check_out")
    private LocalDateTime checkOut;

    @Column(name = "entry_photo", length = 255)
    private String entryPhoto;
}