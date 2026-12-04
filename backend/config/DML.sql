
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
('Teclado Mecánico RGB', 'Teclado mecánico con iluminación RGB', 59990, 49990, 'https://imgs.search.brave.com/8IBbokGX2q94Uu4PPDLkylkUeRD9qwXX5bLJAJEXhI8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9yZWRy/YWdvbi5jb20vY2Ru/L3Nob3AvZmlsZXMv/UmVkcmFnb25LNTY1/LVJHQjEwNS1LZXlS/R0JCYWNrbGlnaHRN/ZWNoYW5pY2FsS2V5/Ym9hcmRERUxheW91/dF8yXzFfMV8tUGhv/dG9yb29tLnBuZz92/PTE3MjUzNTUxMTUm/d2lkdGg9MTYwMA', 25),

('Mouse Gamer', 'Mouse óptico con 4 botones programables', 29990, 24990, 'https://imgs.search.brave.com/6zHiYiklVaFc3O5yOmVzVRcGf7_Eq5jXG-JTTqY-VjY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5vZmZpY2VkZXBv/dC5jb20vaW1hZ2Vz/L3RfbGFyZ2UsZl9h/dXRvL3Byb2R1Y3Rz/Lzc1Njk3MjQvMS5q/cGc', 40),

('Monitor 24 pulgadas', 'Monitor Full HD de 75Hz', 129990, NULL, 'https://imgs.search.brave.com/Ci474Ciq1VnGL4Dlx5-mUGOzNsTwosQaOcAdl4Fa3ws/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9odHRw/Mi5tbHN0YXRpYy5j/b20vRF9RX05QXzJY/Xzk5MTA5Ny1NTEEx/MDAwMzg0MjQwMDFf/MTIyMDI1LUUud2Vi/cA', 15),

('Auriculares Gaming', 'Auriculares con micrófono y sonido envolvente', 49990, 39990, 'https://imgs.search.brave.com/N3efy14Q-Ig5Si_BYX8BMYrYnycUPzszVg9F6gLXryE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NDFRcDMxTktucFMu/anBn', 30),

('Disco SSD 1TB', 'Unidad de almacenamiento SSD SATA', 89990, 79990, 'https://imgs.search.brave.com/PETZmkNwp0xXl98vAVj0i2gi5DhOwPLj7pTB0gIWyWw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWM1LmRlcG9zaXRw/aG90b3MuY29tLzEw/MDAxMjgvNTA0L2kv/NDUwL2RlcG9zaXRw/aG90b3NfNTA0MzQ1/Ni1zdG9jay1waG90/by01MTJnYi1zb2xp/ZC1zdGF0ZS1kcml2/ZS1zc2QuanBn', 12),

('Memoria RAM 16GB', 'Memoria DDR4 de 3200MHz', 45990, NULL, 'https://imgs.search.brave.com/wswtdOUXXHIjdMqqNKyA9UsU86enHjsPUEBdRYXxoWM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFlNllXSmlvLUwu/anBn', 20),

('Webcam HD', 'Cámara web con resolución 1080p', 34990, 29990, 'https://imgs.search.brave.com/-vJNQO7DvaDoUV57v-6piViprkRzl6Lm_mB2KCQXN_c/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFoNE5UZ0lxU0wu/anBn', 18),

('Router WiFi 6', 'Router inalámbrico de doble banda', 79990, NULL, 'https://imgs.search.brave.com/YLVEOEqoY4QEbGhksFstThhAFH2jcm3eV3qOwzqG1HQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMucGNlbC5jb20v/bXAvUmVkZXMtUnV0/ZWFkb3Jlcy1JbmFs/YW1icmljb3MtVFAt/TElOSy1BcmNoZXIt/QVgxMC0zMjk1OTIt/R3ZsRjl1Ukp0NTA0/N2hYay5qcGc', 10),

('Micrófono USB', 'Micrófono condensador para streaming', 64990, 54990, 'https://imgs.search.brave.com/jRQTFAyaOUEA8kVWuL90TTIB-tNIJdvWLQMgBxag760/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly91cy5t/YXhnYW1pbmcuY29t/L2JpbGRlci9hcnRp/a2xhci9saXRlbi8z/MTAzN19TLmpwZz9t/PTE3MTU3NjQwNDk', 8),

('Notebook Gamer', 'Notebook con procesador de alto rendimiento', 899990, 849990, 'https://imgs.search.brave.com/qAaSTDuQBDaeikhTE2RWj7F8qOxSMUE6knh2PUZFq1g/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NDFRVUMreFl5VEwu/anBn', 5);

INSERT INTO historial(change_type, change_desc, change_value) 
  VALUES
  ('Product modified', 'Descuento temporal hasta 20/12', 'Webcam HD'),
  ('Product deleted', '', 'Memoria DDR3 de 2400MHz'),
  ('Process started', '', 'Network Monitor'),
  ('User banned', 'Usuario sospechoso y sin autorización fisica', 'Angel');

select * from historial;
select * from procesos;
select * from productos;