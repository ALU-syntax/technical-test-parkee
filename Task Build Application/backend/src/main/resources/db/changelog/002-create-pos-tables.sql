--liquibase formatted sql

--changeset you:002-1 splitStatements:true endDelimiter:;
CREATE TABLE ticket (
                        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
                        plat_nomor VARCHAR(20) NOT NULL,
                        vehicle_type_id BIGINT UNSIGNED NOT NULL,
                        check_in DATETIME NOT NULL,
                        check_out DATETIME NULL,
                        entry_photo VARCHAR(255) NULL,
                        PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

ALTER TABLE ticket
    ADD CONSTRAINT fk_ticket_vehicle_type
        FOREIGN KEY (vehicle_type_id) REFERENCES vehicle_type (id)
            ON DELETE RESTRICT ON UPDATE CASCADE;

--changeset you:002-2 splitStatements:true endDelimiter:;
CREATE TABLE `transaction` (
                               id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
                               ticket_id BIGINT UNSIGNED NOT NULL,
                               total DECIMAL(12,2) NOT NULL,
                               payment_method_id BIGINT UNSIGNED NOT NULL,
                               created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                               voucher_id BIGINT UNSIGNED NULL,
                               voucher_nominal DECIMAL(12,2) NULL,
                               exit_photo VARCHAR(255) NULL,
                               PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

ALTER TABLE `transaction`
    ADD CONSTRAINT fk_tx_ticket
        FOREIGN KEY (ticket_id) REFERENCES ticket (id)
            ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `transaction`
    ADD CONSTRAINT fk_tx_payment_method
        FOREIGN KEY (payment_method_id) REFERENCES payment_method (id)
            ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `transaction`
    ADD CONSTRAINT fk_tx_voucher
        FOREIGN KEY (voucher_id) REFERENCES voucher (id)
            ON DELETE SET NULL ON UPDATE CASCADE;
