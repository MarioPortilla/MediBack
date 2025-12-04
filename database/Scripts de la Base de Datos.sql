-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Servidor: b6tv4ehkw12mewu7cvet-mysql.services.clever-cloud.com:3306
-- Tiempo de generación: 04-12-2025 a las 21:22:29
-- Versión del servidor: 8.0.22-13
-- Versión de PHP: 8.2.29

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `b6tv4ehkw12mewu7cvet`
--
CREATE DATABASE IF NOT EXISTS `b6tv4ehkw12mewu7cvet` DEFAULT CHARACTER SET utf8 COLLATE utf8_general_ci;
USE `b6tv4ehkw12mewu7cvet`;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `Medicamentos`
--

CREATE TABLE `Medicamentos` (
  `id` int NOT NULL,
  `nombre` varchar(255) NOT NULL,
  `categoria` varchar(100) NOT NULL,
  `cantidad` int NOT NULL,
  `fecha_expiracion` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Volcado de datos para la tabla `Medicamentos`
--

INSERT INTO `Medicamentos` (`id`, `nombre`, `categoria`, `cantidad`, `fecha_expiracion`) VALUES
(1, 'Paracetamol 500mg', 'Analgésico', 150, '2026-11-15'),
(2, 'Amoxicilina 500mg', 'Antibiótico', 80, '2025-05-20'),
(3, 'Vitamina C 1000mg', 'Vitamina', 200, '2027-08-01'),
(4, 'Ibuprofeno 400mg', 'Antiinflamatorio', 120, '2026-03-10'),
(5, 'Omeprazol 20mg', 'Gastrointestinal', 90, '2025-10-25'),
(6, 'Loratadina 10mg', 'Antihistamínico', 50, '2027-01-05'),
(7, 'Metformina 850mg', 'Diabetes', 300, '2026-07-12'),
(8, 'Amlodipino 5mg', 'Cardiovascular', 180, '2025-04-01'),
(9, 'Salbutamol Spray', 'Respiratorio', 30, '2025-03-30'),
(10, 'Multivitamínico Diario', 'Vitamina', 100, '2027-10-20'),
(11, 'Diclofenaco Gel', 'Antiinflamatorio Tópico', 45, '2026-06-05'),
(12, 'Clonazepam 2mg', 'Sistema Nervioso', 60, '2025-01-01'),
(13, 'Levotiroxina 50mcg', 'Tiroides', 250, '2026-02-18'),
(14, 'Ciprofloxacino 500mg', 'Antibiótico', 75, '2025-09-07'),
(15, 'Acetaminofén Pediátrico', 'Analgésico', 110, '2026-09-01'),
(16, 'Ranitidina 150mg', 'Gastrointestinal', 130, '2027-04-14'),
(17, 'Furosemida 40mg', 'Diurético', 160, '2025-12-08'),
(18, 'Atorvastatina 20mg', 'Cardiovascular', 210, '2026-04-22'),
(19, 'Dexametasona Iny.', 'Corticosteroide', 20, '2025-02-17'),
(20, 'Calcio + Vitamina D', 'Suplemento', 140, '2027-03-19'),
(21, 'Sulfato Ferroso', 'Suplemento', 170, '2026-10-03'),
(22, 'Naproxeno 550mg', 'Analgésico', 95, '2025-08-28'),
(23, 'Azitromicina 500mg', 'Antibiótico', 40, '2025-07-11'),
(24, 'Hidrocortisona Crema', 'Dermatológico', 55, '2026-12-25'),
(25, 'Losartán 50mg', 'Cardiovascular', 220, '2027-02-28'),
(26, 'Fluconazol 150mg', 'Antifúngico', 25, '2025-06-15'),
(27, 'Tiamina B1', 'Vitamina', 190, '2027-09-10'),
(28, 'Metoclopramida 10mg', 'Gastrointestinal', 85, '2026-05-01'),
(29, 'Prednisona 5mg', 'Corticosteroide', 105, '2025-11-05'),
(30, 'Glibenclamida 5mg', 'Diabetes', 230, '2026-08-16'),
(31, 'prueba1', 'Vitamina', 3, '2025-12-05'),
(32, 'prueba2', 'Vitamina', 1, '2025-12-05'),
(47, 'prueba3', 'Analgésico', 1, '2025-12-06');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `Medicamentos`
--
ALTER TABLE `Medicamentos`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `Medicamentos`
--
ALTER TABLE `Medicamentos`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=48;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
