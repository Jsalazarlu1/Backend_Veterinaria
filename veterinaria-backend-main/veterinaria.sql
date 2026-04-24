-- Crear base de datos
CREATE DATABASE IF NOT EXISTS veterinaria_db;

-- Usar base de datos
USE veterinaria_db;

-- Eliminar tabla si existe
DROP TABLE IF EXISTS mascota;

-- Crear tabla
CREATE TABLE mascota (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    edad INT NOT NULL CHECK (edad >= 0)
);

-- Insertar datos de prueba
INSERT INTO mascota (nombre, tipo, edad) VALUES
('Rocky', 'Perro', 3),
('Misu', 'Gato', 2),
('Luna', 'Perro', 5),
('Max', 'Perro', 4),
('Nina', 'Gato', 1);

-- Consultar
SELECT * FROM mascota;
