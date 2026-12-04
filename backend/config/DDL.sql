-- CREATE DATABASE empresa;

CREATE TABLE procesos (
    process_id SERIAL PRIMARY KEY,
    process_name VARCHAR(100) NOT NULL,
    process_class VARCHAR(30) NOT NULL
        CHECK (process_class IN (
            'seguridad',
            'redes',
            'administrador de cuentas',
            'marketing'
        )),
    process_state VARCHAR(30) NOT NULL
        CHECK (process_state IN (
            'Activo',
            'Reiniciandose',
            'Apagado'
        ))
);

CREATE TABLE productos (
    product_id SERIAL PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    product_desc VARCHAR(255),
    price NUMERIC(10,2) NOT NULL CHECK (price > 0),
    discount NUMERIC(10,2) CHECK (discount < price),
    img_url VARCHAR(325) NOT NULL,
    stock INTEGER NOT NULL CHECK (stock > 0)
);

CREATE TABLE historial (
    change_id SERIAL PRIMARY KEY,
    change_type VARCHAR(40) NOT NULL,
    change_desc VARCHAR(100),
    change_value VARCHAR(255) NOT NULL
);