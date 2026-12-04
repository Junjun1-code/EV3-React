
INSERT INTO procesos
(process_name, process_class, process_state)
VALUES
('Firewall Manager', 'seguridad', 'Activo'),
('Antivirus Service', 'seguridad', 'Activo'),
('Intrusion Detection', 'seguridad', 'Activo'),
('Network Monitor', 'redes', 'Activo'),
('DHCP Server', 'redes', 'Activo'),
('DNS Resolver', 'redes', 'Apagado'),
('Account Manager', 'administrador de cuentas', 'Activo'),
('Permission Manager', 'administrador de cuentas', 'Activo'),
('Email Campaign', 'marketing', 'Activo'),
('Advertisement Manager', 'marketing', 'Apagado'),
('Analytics Service', 'marketing', 'Reiniciandose');

INSERT INTO productos
(product_name, product_desc, price, discount, img_url, stock)
VALUES
('Teclado Mecánico RGB', 'Teclado mecánico con iluminación RGB', 59990, 49990, 'https://example.com/teclado.jpg', 25),

('Mouse Gamer', 'Mouse óptico con 4 botones programables', 29990, 24990, 'https://example.com/mouse.jpg', 40),

('Monitor 24 pulgadas', 'Monitor Full HD de 75Hz', 129990, NULL, 'https://example.com/monitor.jpg', 15),

('Auriculares Gaming', 'Auriculares con micrófono y sonido envolvente', 49990, 39990, 'https://example.com/auriculares.jpg', 30),

('Disco SSD 1TB', 'Unidad de almacenamiento SSD SATA', 89990, 79990, 'https://example.com/ssd.jpg', 12),

('Memoria RAM 16GB', 'Memoria DDR4 de 3200MHz', 45990, NULL, 'https://example.com/ram.jpg', 20),

('Webcam HD', 'Cámara web con resolución 1080p', 34990, 29990, 'https://example.com/webcam.jpg', 18),

('Router WiFi 6', 'Router inalámbrico de doble banda', 79990, NULL, 'https://example.com/router.jpg', 10),

('Micrófono USB', 'Micrófono condensador para streaming', 64990, 54990, 'https://example.com/microfono.jpg', 8),

('Notebook Gamer', 'Notebook con procesador de alto rendimiento', 899990, 849990, 'https://example.com/notebook.jpg', 5);

INSERT INTO historial(change_type, change_desc, change_value) 
  VALUES
  ('Product modified', 'Descuento temporal hasta 20/12', 'Webcam HD'),
  ('Product deleted', '', 'Memoria DDR3 de 2400MHz'),
  ('Process started', '', 'Network Monitor'),
  ('User banned', 'Usuario sospechoso y sin autorización fisica', 'Angel');

select * from historial;
select * from procesos;
select * from productos;