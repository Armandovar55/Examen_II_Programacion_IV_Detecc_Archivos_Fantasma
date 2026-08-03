CREATE DATABASE archivos_fantasmas;

-- Registra cada ejecución de un escaneo 
CREATE TABLE escaneos (
	id INT AUTO_INCREMENT PRIMARY KEY,
    fecha DATETIME NOT NULL,
    cantidad_archivos INT NOT NULL,
    usuario VARCHAR(100) NOT NULL
);

-- Registrar cada archivo detectado en un escaneo 
CREATE TABLE archivos (
	id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(225) NOT NULL,
    tamaño BIGINT NOT NULL,
    fecha_detectado DATETIME NOT NULL,
    estado ENUM('seguro', 'peligroso', 'eliminado') NOT NULL,
    escaneo_id INT NOT NULL,
    FOREIGN KEY (escaneo_id) REFERENCES escaneos(id)
);

-- Resgitrar acciones posteriores COMMENT
CREATE TABLE movimientos (
	id INT AUTO_INCREMENT PRIMARY KEY,
    archivo_id INT NOT NULL,
    accion ENUM('eliminado', 'restaurado', 'modificado') NOT NULL,
    fecha DATETIME NOT NULL,
    usuario VARCHAR(100),
    FOREIGN KEY (archivo_id) REFERENCES archivos(id)
);