--liquibase formatted sql

--changeset you:001-payment-method
CREATE TABLE payment_method (
                                id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
                                name VARCHAR(100) NOT NULL,
                                status TINYINT(1) NOT NULL DEFAULT 1,
                                PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--changeset you:001-vehicle-type
CREATE TABLE vehicle_type (
                              id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
                              name VARCHAR(100) NOT NULL,
                              price_per_hour DECIMAL(12,2) NOT NULL,
                              status TINYINT(1) NOT NULL DEFAULT 1,
                              PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--changeset you:001-voucher
CREATE TABLE voucher (
                         id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
                         name VARCHAR(100) NOT NULL,
                         nominal DECIMAL(12,2) NOT NULL,
                         status TINYINT(1) NOT NULL DEFAULT 1,
                         PRIMARY KEY (id),
                         UNIQUE KEY uk_voucher_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
