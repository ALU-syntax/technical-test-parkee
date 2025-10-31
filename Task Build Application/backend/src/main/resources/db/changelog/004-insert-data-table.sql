--liquibase formatted sql

-- ============================================================================
-- SEED: PAYMENT METHOD
-- ============================================================================

--changeset you:seed-001-payment-method context: seed
--preconditions onFail:MARK_RAN
--precondition-sql-check expectedResult:0 SELECT COUNT(*) FROM payment_method;
INSERT INTO payment_method (name, status) VALUES
                                              ('CASH',     1),
                                              ('QRIS',     1),
                                              ('CARD',     1),
                                              ('E-WALLET', 1);
--rollback DELETE FROM payment_method WHERE name IN ('CASH','QRIS','CARD','E-WALLET');

-- ============================================================================
-- SEED: VEHICLE TYPE
--   Sesuaikan price_per_hour bila perlu (di contoh: Mobil 3000, Motor 2000, Truck 5000)
-- ============================================================================

--changeset you:seed-002-vehicle-type context: seed
--preconditions onFail:MARK_RAN
--precondition-sql-check expectedResult:0 SELECT COUNT(*) FROM vehicle_type;
INSERT INTO vehicle_type (name, price_per_hour, status) VALUES
                                                            ('Mobil',  3000.00, 1),
                                                            ('Motor',  2000.00, 1),
                                                            ('Truck',  5000.00, 1);
--rollback DELETE FROM vehicle_type WHERE name IN ('Mobil','Motor','Truck');

-- ============================================================================
-- SEED: VOUCHER
--   Perhatikan UNIQUE (name). Ganti/rename jika sudah dipakai.
-- ============================================================================

--changeset you:seed-003-voucher context: seed
--preconditions onFail:MARK_RAN
--precondition-sql-check expectedResult:0 SELECT COUNT(*) FROM voucher;
INSERT INTO voucher (name, nominal, status) VALUES
                                                ('WELCOME10', 10000.00, 1),
                                                ('PROMO50',   50000.00, 1),
                                                ('NIGHTOWL',  15000.00, 1);
--rollback DELETE FROM voucher WHERE name IN ('WELCOME10','PROMO50','NIGHTOWL');
