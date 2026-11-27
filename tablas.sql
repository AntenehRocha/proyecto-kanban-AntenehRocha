\c "proyecto-kanban"

CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    correo varchar(50),
    password varchar(255)
);