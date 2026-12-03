\c "proyecto-kanban"

CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    correo VARCHAR(50),
    password VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS tableros (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50),
    columnas JSON DEFAULT '["Ideas", "Por hacer", "En progreso", "Hecho"]',
    usuario_id INT REFERENCES usuarios(id)
);

CREATE TABLE IF NOT EXISTS tareas (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(50),
    descripcion TEXT,
    columna VARCHAR(20) DEFAULT 'Ideas',
    tablero_id INT REFERENCES tableros(id)
);
