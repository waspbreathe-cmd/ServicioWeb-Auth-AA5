-- Esquema relacional base - TEJOGEST PRO
-- Evidencia: GA8-220501096-AA1-EV01
-- Nota: El prototipo actual en index.js simula estos datos en memoria.

CREATE DATABASE IF NOT EXISTS tejogest_pro
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE tejogest_pro;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    rol VARCHAR(30) NOT NULL
);

CREATE TABLE canchas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    estado ENUM('Disponible', 'Ocupada', 'Mantenimiento') NOT NULL DEFAULT 'Disponible',
    tarifa_hora DECIMAL(10, 2) NOT NULL
);

CREATE TABLE clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    correo VARCHAR(100)
);

CREATE TABLE reservas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NULL,
    cliente_nombre VARCHAR(100) NOT NULL,
    telefono VARCHAR(20) DEFAULT 'Sin teléfono',
    cancha_id INT NOT NULL,
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    estado VARCHAR(30) NOT NULL DEFAULT 'Confirmada',
    CONSTRAINT fk_reservas_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    CONSTRAINT fk_reservas_cancha FOREIGN KEY (cancha_id) REFERENCES canchas(id)
);

CREATE TABLE facturas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reserva_id INT NOT NULL,
    cliente_id INT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    fecha_emision DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_facturas_reserva FOREIGN KEY (reserva_id) REFERENCES reservas(id),
    CONSTRAINT fk_facturas_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

INSERT INTO canchas (nombre, tipo, estado, tarifa_hora) VALUES
('Cancha 1 - Principal', 'Tejo Tradicional', 'Disponible', 25000.00),
('Cancha 2 - Cubierta', 'Mini Tejo', 'Disponible', 20000.00);