<<<<<<< HEAD
# Mi App - CRUD de Beneficiarios

Aplicación web desarrollada con Next.js y MySQL para la gestión de datos de beneficiarios, construida como proyecto de clase en el programa Tecnólogo en Análisis y Desarrollo de Software del SENA.

## Tecnologías utilizadas

- Next.js (App Router)
- React
- MySQL
- Railway (base de datos en la nube)
- Bootstrap 5
- mysql2

## Funcionalidades

- CRUD completo de Localidades
- Consulta de Universidades, Núcleo Básico del Conocimiento y Grupo Étnico
- Actualización de Zonas y Sectores
- Registro de Convocatorias y Modalidades de Corte
- Eliminación de registros de Discapacidad y Saber 11

## Estructura del proyecto

mi-app/
├── app/
│   ├── api/              # Controladores (rutas API)
│   ├── localidades/      # Vista CRUD localidades
│   ├── universidades/    # Vista consulta
│   ├── nucleo-basico/    # Vista consulta
│   ├── grupo-etnico/     # Vista consulta
│   ├── zona/             # Vista actualización
│   ├── sector/           # Vista actualización
│   ├── convocatorias/    # Vista inserción
│   ├── modalidad-corte/  # Vista inserción
│   ├── discapacidad/     # Vista eliminación
│   └── saber-11/         # Vista eliminación
├── db/
│   └── connection.js     # Conexión a Railway
├── models/
│   └── localidadModel.js # Modelo de datos
└── .env.local            # Variables de entorno

## Instalación

1. Clona el repositorio:
   git clone https://github.com/tu-usuario/mi-app.git

2. Instala las dependencias:
   npm install

3. Crea el archivo .env.local en la raíz y agrega tu URL de Railway:
   DATABASE_URL="mysql://usuario:contraseña@host:puerto/railway"

4. Corre el servidor de desarrollo:
   npm run dev

5. Abre el navegador en http://localhost:3000

## Autor

Santiago — Aprendiz SENA, Tecnólogo en Análisis y Desarrollo de Software
=======
# Mi-App_Localidades
>>>>>>> 9bb72f280cda31cca86db17af7072a6675d7d3fe
