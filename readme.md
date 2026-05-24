# Route Backend 🚌

Backend escalable para la gestión de rutas de transporte, desarrollado con **Node.js**, **Express** y **MongoDB**, siguiendo los principios de **Clean Architecture** y **Clean Code**.

## 🚀 Características

- **Arquitectura Limpia**: Separación clara de responsabilidades en capas (Dominio, Aplicación, Infraestructura y Presentación).
- **Validación de Datos**: Esquemas de validación robustos utilizando [Zod](https://zod.dev/).
- **Manejo de Errores**: Sistema global de manejo de errores operativo y de desarrollo.
- **Seguridad**: Implementación de `helmet`, `cors`, `bcrypt` para hashing y `JWT` para autenticación.
- **Escalabilidad**: Estructura modular preparada para el crecimiento del sistema.

## 📁 Estructura del Proyecto

```text
src/
├── app/                # Configuración de Express y middlewares globales
│   ├── config/         # Variables de entorno y configuración central
│   ├── middlewares/    # Middlewares (validación, auth, etc.)
│   └── routes/         # Enrutador principal
├── core/               # Núcleo de la aplicación (independiente del framework)
│   ├── errors/         # Clases de error personalizadas y manejador global
│   └── utils/          # Utilidades comunes (catchAsync, etc.)
├── infrastructure/     # Detalles técnicos y herramientas externas
│   ├── database/       # Conexión a la base de datos
│   ├── models/         # Esquemas de Mongoose
│   └── repositories/   # Implementación de la persistencia (Acceso a datos)
├── modules/            # Módulos de negocio (Auth, Drivers, Students, etc.)
│   └── [module]/
│       ├── application/# Casos de uso (Lógica de negocio)
│       └── presentation/# Controladores y rutas del módulo
└── shared/             # Elementos compartidos entre capas
    ├── responses/      # Formateadores de respuesta estándar
    └── validators/     # Esquemas de validación Zod
```

## 🛠️ Instalación y Configuración

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd route-backend
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   Crea un archivo `.env` en la raíz del proyecto basándote en el siguiente ejemplo:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/route-backend
   JWT_SECRET=tu_secreto_super_seguro
   NODE_ENV=development
   ```

4. **Iniciar el servidor**
   ```bash
   # Modo desarrollo (con nodemon)
   npm run dev

   # Modo producción
   npm start
   ```

## 🛣️ API Endpoints (v1)

### Autenticación
- `POST /api/v1/auth/register`: Registrar un nuevo usuario.
- `POST /api/v1/auth/login`: Iniciar sesión y obtener token JWT.

### Salud del Sistema
- `GET /health`: Verificar el estado del servidor.

## 🛡️ Estándares de Código

Este proyecto utiliza:
- **Clean Code**: Nombres semánticos, funciones de responsabilidad única y código legible.
- **Principios SOLID**: Aplicados especialmente en la capa de aplicación e infraestructura.
- **Async/Await**: Manejo de asincronía limpio con el wrapper `catchAsync`.

---
Desarrollado con ❤️ para la gestión eficiente de rutas.
