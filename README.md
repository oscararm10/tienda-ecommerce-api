# 🛍️ Tienda E-commerce API - NestJS + MongoDB

REST API completa para una tienda de productos desarrollada con NestJS y MongoDB.

## 🚀 Características

- ✅ Gestión de Categorías (CRUD)
- ✅ Gestión de Productos (CRUD + búsqueda + filtrado)
- ✅ Carrito de compras (añadir, actualizar, eliminar items)
- ✅ Validación de datos con class-validator
- ✅ Paginación de productos
- ✅ Búsqueda de productos por nombre y descripción
- ✅ Manejo de stock
- ✅ CORS habilitado
- ✅ Tipado completo con TypeScript

## 📋 Prerequisitos

- Node.js v18+ 
- npm o yarn
- MongoDB v4.4+ (local o Atlas)

## 🔧 Instalación

### 1. Clonar o descargar el proyecto
```bash
cd tienda-ecommerce
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crear archivo `.env` en la raíz del proyecto:

```env
MONGODB_URI=mongodb://localhost:27017/tienda-ecommerce
PORT=3000
```

**Nota:** Si usas MongoDB Atlas, reemplaza `MONGODB_URI` con tu conexión de Atlas:
```env
MONGODB_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/tienda-ecommerce
```

## 🏃 Ejecutar la aplicación

### Desarrollo (con reinicio automático)
```bash
npm run start:dev
```

### Producción
```bash
npm run build
npm run start:prod
```

### Pruebas
```bash
npm test
```

La API estará disponible en `http://localhost:3000`

## 📚 Documentación de Endpoints

Ver [API_DOCUMENTATION.md](API_DOCUMENTATION.md) para la documentación completa de todos los endpoints.

## 🔌 Endpoints Principales

### Categorías
- `POST /categories` - Crear categoría
- `GET /categories` - Obtener todas las categorías
- `GET /categories/:id` - Obtener categoría por ID
- `PUT /categories/:id` - Actualizar categoría
- `DELETE /categories/:id` - Eliminar categoría

### Productos
- `POST /products` - Crear producto
- `GET /products` - Obtener productos (con paginación)
- `GET /products/search?q=` - Buscar productos
- `GET /products/category/:categoryId` - Obtener productos por categoría
- `GET /products/:id` - Obtener producto por ID
- `PUT /products/:id` - Actualizar producto
- `PUT /products/:id/stock` - Actualizar stock
- `DELETE /products/:id` - Eliminar producto

### Carrito
- `POST /cart` - Crear carrito
- `GET /cart/:sessionId` - Obtener carrito
- `POST /cart/:sessionId/items` - Agregar al carrito
- `PUT /cart/:sessionId/items/:productId` - Actualizar item del carrito
- `DELETE /cart/:sessionId/items/:productId` - Remover del carrito
- `DELETE /cart/:sessionId/clear` - Vaciar carrito
- `DELETE /cart/:sessionId` - Eliminar carrito

## 🧪 Pruebas con Postman/Thunder Client

1. Importar archivo `postman-collection.json` en Postman
2. Configurar variables globales si es necesario
3. Ejecutar las pruebas de los diferentes endpoints

## 📁 Estructura del Proyecto

```
src/
├── categories/
│   ├── dto/
│   ├── schemas/
│   ├── categories.controller.ts
│   ├── categories.service.ts
│   └── categories.module.ts
├── products/
│   ├── dto/
│   ├── schemas/
│   ├── products.controller.ts
│   ├── products.service.ts
│   └── products.module.ts
├── cart/
│   ├── dto/
│   ├── schemas/
│   ├── cart.controller.ts
│   ├── cart.service.ts
│   └── cart.module.ts
├── config/
│   └── database.config.ts
├── app.module.ts
├── app.controller.ts
├── app.service.ts
└── main.ts
```

## 🛡️ Validaciones

Los endpoints utilizan validación automática mediante DTOs:

- **Categorías**: Nombre único requerido
- **Productos**: Nombre y precio requeridos, stock >= 0
- **Carrito**: SessionId requerido, cantidad >= 1

## 🔒 Manejo de Errores

- `200` - OK
- `201` - Created
- `400` - Bad Request (validación)
- `404` - Not Found
- `409` - Conflict (duplicados)
- `500` - Internal Server Error

## 🧰 Scripts Disponibles

```bash
npm run start          # Iniciar servidor
npm run start:dev     # Iniciar en modo desarrollo
npm run start:debug   # Iniciar con debug
npm run start:prod    # Iniciar en producción
npm run build         # Compilar TypeScript
npm run lint          # Ejecutar ESLint
npm test              # Ejecutar tests
npm run test:watch    # Tests en modo watch
npm run test:cov      # Tests con coverage
npm run test:e2e      # Tests E2E
```

## 📦 Dependencias Principales

- `@nestjs/core` - Framework NestJS
- `@nestjs/mongoose` - Integración con MongoDB
- `mongoose` - ODM para MongoDB
- `@nestjs/config` - Manejo de configuración
- `class-validator` - Validación de datos
- `class-transformer` - Transformación de datos

## 📝 Notas

- MongoDB debe estar corriendo en tu máquina o en Atlas
- La API tiene CORS habilitado para todas las rutas
- Los DTOs validan automáticamente los datos de entrada
- Los productos se relacionan automáticamente con las categorías

## 🤝 Contribución

Este es un proyecto de ejemplo. Siéntete libre de modificar y extender según tus necesidades.

## 📄 Licencia

UNLICENSED
