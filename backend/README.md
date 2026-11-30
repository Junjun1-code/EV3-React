Para desarrollar en este proyecto ejecute por la terminal los comandos:

```bash
  npm i
  npm run dev
```
y crear un .env donde copiar estas variables de entorno

//inicio .env
# SERVER APP
PORT=3000
# SQL DATABASE: PSQL
DB_USER=postgres
DB_PASSWORD= postgres
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=cornercoffeeshop
# Neon Auth (misma URL configurada en VITE_NEON_AUTH_URL del frontend)
NEON_AUTH_BASE_URL=https://tu-endpoint-neon-auth/neondb/auth
# JWT legado para el endpoint /login propio; ya no autentica las rutas protegidas
JWT_SECRET_KEY="tu_token"
// fin .env

## Authors
Alvaro Riquelme, Paulina González, Dante Vasquez

