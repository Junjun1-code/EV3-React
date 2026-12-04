- Pasos para inicializar el servidor

  - Dirigirse a backend y ejecutar "npm install"
  - Dirigirse a frontend y ejecutar "npm install"
  - En 2 terminales diferentes, realizar "npm run dev" para frontend y backend respectivamente

- Pasos para preparar base de datos

  - Dirigirse a NeonDB
  - Iniciar sesion y crear nuevo proyecto. Activar Better Auth antes de finalizar la creación. (Se puede activar después de la creación en caso de olvidarse el paso)
  - Dirigirse a "SQL Editor" y copiar sentencias SQL dentro de la ruta "./backend/config/DDL.sql" y "./backend/config/DML.sql" dentro del editor de SQL.
  - Ejecutar la sentencia SQL dentro del editor
  - Presionar el boton "connect" y luego "Connection string" para modificarlo a "parameters only". Copiar el snippet que otorga Neon.
  - Crear un archivo en la ruta "./backend" con el nombre ".env". Agregar el texto copiado en el archivo y las siguientes lineas: " CLIENT_URL=http://localhost:5173
                          PORT=3000 "
  - Dirigirse a "Better Auth" dentro de NeonDB. Presionar "Configure Auth".
  - Dentro de la configuración, copiar la variable "Auth_URL" e ingresarla dentro del archivo .env, cambiandole su nombre a 'VITE_NEON_AUTH_URL'
  - Dentro de la ruta '/frontend/' crear un segundo archivo '.env' y agregarle únicamente la linea de 'VITE_NEON_AUTH_URL'
  
- Pasos para crear usuario

  - Inicializar la app de react, ingresar a la pestaña de login y acceder a "Sign up" para crear un nuevo usuario.
- Ingresar datos (reales o falsos) para el nuevo usuario y crear el nuevo usuario dentro de la página web.
- Dirigirse a NeonDB para ingresar a la pestaña de "Better Auth" y apretar "View all X users" (al lado del boton de "Create user")
- Buscar la columna de nombre "role" y modificar el valor a uno de los siguientes: "seguridad" "administrador de cuentas" "marketing"
- Presionar el boton "Submit"
- El usuario esta listo para ser usado en la página web.
