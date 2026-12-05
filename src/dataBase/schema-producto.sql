CREATE TABLE IF NOT EXISTS productos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT NOT NULL,
    precio NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    categoria VARCHAR(100) DEFAULT 'General',
    imagen_url TEXT
);