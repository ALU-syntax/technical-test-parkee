package com.technicaltest.parkee.paymentmethod;

import com.technicaltest.parkee.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter; import lombok.Setter;

@Entity
@Table(name = "payment_method")
@Getter @Setter
public class PaymentMethod extends BaseEntity {

    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @Column(name = "status")
    private int status;
}
