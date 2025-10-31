package com.technicaltest.parkee.voucher;

// Voucher.java (minimal, hanya id)

import com.technicaltest.parkee.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter; import lombok.Setter;
import java.math.BigDecimal;

@Entity
@Table(name = "voucher")
@Getter @Setter
public class Voucher extends BaseEntity {

    @Column(name = "name")
    private String name;

    @Column(name = "nominal", precision = 12, scale = 2)
    private BigDecimal nominal;
}
