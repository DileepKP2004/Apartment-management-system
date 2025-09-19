-- Create Database
CREATE DATABASE IF NOT EXISTS apartment_management;
USE apartment_management;

-- APARTMENTS Table
CREATE TABLE IF NOT EXISTS APARTMENTS (
    apartment_id INT PRIMARY KEY AUTO_INCREMENT,
    building_address VARCHAR(255) NOT NULL,
    flat_numbers INT NOT NULL
);

-- STAFFS Table
CREATE TABLE IF NOT EXISTS STAFFS (
    staff_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    role ENUM('admin', 'manager', 'security', 'maintenance') NOT NULL,
    apartment_id INT,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE,
    FOREIGN KEY (apartment_id) REFERENCES APARTMENTS(apartment_id)
        ON DELETE CASCADE
);

-- FLATS Table
CREATE TABLE IF NOT EXISTS FLATS (
    flat_id INT PRIMARY KEY AUTO_INCREMENT,
    floor_no INT NOT NULL,
    status ENUM('occupied', 'vacant', 'maintenance') DEFAULT 'vacant',
    apartment_id INT,
    FOREIGN KEY (apartment_id) REFERENCES APARTMENTS(apartment_id)
        ON DELETE CASCADE
);

-- TENANTS Table
CREATE TABLE IF NOT EXISTS TENANTS (
    tenant_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    phone_no VARCHAR(15),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255) NOT NULL,
    flat_id INT,
    FOREIGN KEY (flat_id) REFERENCES FLATS(flat_id)
        ON DELETE CASCADE
);

-- TRANSACTIONS Table
CREATE TABLE IF NOT EXISTS TRANSACTIONS (
    transaction_id INT PRIMARY KEY AUTO_INCREMENT,
    amount_paid DECIMAL(10,2) NOT NULL,
    tenant_id INT,
    payment_date DATE NOT NULL,
    mode_of_payment ENUM('cash', 'card', 'bank_transfer', 'online') NOT NULL,
    description VARCHAR(255),
    FOREIGN KEY (tenant_id) REFERENCES TENANTS(tenant_id)
        ON DELETE CASCADE
);

-- LEASE_AGREEMENT Table
CREATE TABLE IF NOT EXISTS LEASE_AGREEMENT (
    lease_id INT PRIMARY KEY AUTO_INCREMENT,
    amount_paid DECIMAL(10,2) NOT NULL,
    lease_start_date DATE NOT NULL,
    lease_end_date DATE NOT NULL,
    monthly_rent DECIMAL(10,2) NOT NULL,
    apartment_id INT,
    tenant_id INT,
    FOREIGN KEY (apartment_id) REFERENCES APARTMENTS(apartment_id)
        ON DELETE CASCADE,
    FOREIGN KEY (tenant_id) REFERENCES TENANTS(tenant_id)
        ON DELETE CASCADE
);

-- PARKING_SLOTS Table
CREATE TABLE IF NOT EXISTS PARKING_SLOTS (
    slot_id INT PRIMARY KEY AUTO_INCREMENT,
    status ENUM('occupied', 'vacant') DEFAULT 'vacant',
    flat_id INT,
    FOREIGN KEY (flat_id) REFERENCES FLATS(flat_id)
        ON DELETE CASCADE
);

-- VISITORS Table
CREATE TABLE IF NOT EXISTS VISITORS (
    visitor_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    phone_no VARCHAR(15),
    visit_date DATE NOT NULL,
    entry_time TIME,
    exit_time TIME,
    purpose_of_visit VARCHAR(255),
    apartment_id INT,
    FOREIGN KEY (apartment_id) REFERENCES APARTMENTS(apartment_id)
        ON DELETE CASCADE
);

-- Insert Sample Data
INSERT INTO APARTMENTS (building_address, flat_numbers) VALUES
('123 Main Street, Downtown', 50),
('456 Oak Avenue, Uptown', 30),
('789 Pine Road, Suburb', 40);

INSERT INTO STAFFS (name, role, apartment_id, password, email) VALUES
('John Admin', 'admin', 1, '$2a$10$ESo0qvphLWNBVOkEhFprKu8r1jHyU3w.6tzHozwe/8OVCq.yKxoMC', 'admin@apartment.com'),
('Jane Manager', 'manager', 1, '$2a$10$K1QCsuA3yEZympWQ7V/3TeZicsxlwM9d/6IAmTTKBLNZPSUNGJ.3y', 'manager@apartment.com'),
('Bob Security', 'security', 1, '$2a$10$J1jedjmd08lBPkwKvpQVz.fRWZZ3/V71OGnkJJUTKd5i3c4QhqKeO', 'security@apartment.com');

INSERT INTO FLATS (floor_no, status, apartment_id) VALUES
(1, 'occupied', 1),
(1, 'vacant', 1),
(2, 'occupied', 1),
(2, 'vacant', 1),
(3, 'maintenance', 1);

INSERT INTO TENANTS (name, phone_no, email, password, flat_id) VALUES
('Alice Johnson', '555-0101', 'alice@email.com', '$2a$10$foCDYARfvtYOFUUO23UZj.QtKoTY1CIOeGf8dOjTBKjDiY4xJ95ru', 1),
('Bob Smith', '555-0102', 'bob@email.com', '$2a$10$encrypted_password', 3);

INSERT INTO PARKING_SLOTS (status, flat_id) VALUES
('occupied', 1),
('vacant', 2),
('occupied', 3);
