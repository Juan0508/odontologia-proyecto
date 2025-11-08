CREATE DATABASE CitaBD;
GO

USE CitaBD
GO

CREATE TABLE SolicitudesVisita(
id INT IDENTITY(1,1) PRIMARY KEY,
nombre NVARCHAR(100) NOT NULL,
cedula NVARCHAR(13) NOT NULL,
email NVARCHAR(100) NOT NULL,
telefono NVARCHAR(13) NOT NULL,
servicio NVARCHAR(100) NOT NULL,
fecha_visita date NOT NULL,
hora_visita TIME NOT NULL,
fecha_registro DATETIME DEFAULT GETDATE()
);


SELECT * FROM SolicitudesVisita;

CREATE TABLE Usuarios (
    id INT PRIMARY KEY IDENTITY(1,1),
    username NVARCHAR(50) UNIQUE NOT NULL,
    password NVARCHAR(255) NOT NULL,
    nombre NVARCHAR(100) NOT NULL,
    email NVARCHAR(100),
    fecha_creacion DATETIME DEFAULT GETDATE()
);

INSERT INTO Usuarios (username, password, nombre, email)
VALUES ('admin', 'admin', 'Administrador', 'admin@clinica.com');
