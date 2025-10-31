--liquibase formatted sql

--changeset you:003-idx splitStatements:true endDelimiter:;
CREATE INDEX idx_ticket_vehicle_type ON ticket (vehicle_type_id);
CREATE INDEX idx_ticket_plat ON ticket (plat_nomor);
CREATE INDEX idx_tx_ticket ON `transaction` (ticket_id);
CREATE INDEX idx_tx_payment_method ON `transaction` (payment_method_id);
