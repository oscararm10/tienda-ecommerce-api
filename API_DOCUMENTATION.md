# Documentación de la REST API - Tienda de Productos

## Instalación y Configuración

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar base de datos
Crear un archivo `.env` en la raíz del proyecto:

```env
MONGODB_URI=mongodb://localhost:27017/tienda-ecommerce
PORT=3000
```

### 3. Ejecutar el servidor
```bash
# Desarrollo
npm run start:dev

# Producción
npm run build
npm run start:prod
```

---

## Endpoints de la API

### 📂 CATEGORÍAS (Categories)

#### Crear categoría
```http
POST /categories
Content-Type: application/json

{
  "name": "Electrónica",
  "description": "Productos electrónicos",
  "active": true
}
```

#### Obtener todas las categorías
```http
GET /categories
```

#### Obtener categoría por ID
```http
GET /categories/:id
```

#### Actualizar categoría
```http
PUT /categories/:id
Content-Type: application/json

{
  "name": "Electrónica Actualizada",
  "description": "Nueva descripción"
}
```

#### Eliminar categoría
```http
DELETE /categories/:id
```

---

### 🛍️ PRODUCTOS (Products)

#### Crear producto
```http
POST /products
Content-Type: application/json

{
  "name": "Laptop",
  "description": "Laptop de alta gama",
  "price": 1200.00,
  "stock": 50,
  "sku": "LAPTOP-001",
  "category": "64a1b2c3d4e5f6g7h8i9j0k1",
  "images": ["url-imagen-1", "url-imagen-2"],
  "active": true
}
```

#### Obtener todos los productos
```http
GET /products?page=1&limit=10&category=64a1b2c3d4e5f6g7h8i9j0k1
```

Parámetros opcionales:
- `page` - Número de página (default: 1)
- `limit` - Límite por página (default: 10)
- `category` - Filtrar por categoría (ID de categoría)

#### Obtener producto por ID
```http
GET /products/:id
```

#### Buscar productos
```http
GET /products/search?q=laptop
```

#### Obtener productos por categoría
```http
GET /products/category/:categoryId
```

#### Actualizar producto
```http
PUT /products/:id
Content-Type: application/json

{
  "name": "Laptop Pro",
  "price": 1500.00,
  "stock": 45
}
```

#### Actualizar stock de producto
```http
PUT /products/:id/stock
Content-Type: application/json

{
  "quantity": 5
}
```

#### Eliminar producto
```http
DELETE /products/:id
```

---

### 🛒 CARRITO (Cart)

#### Crear/obtener carrito
```http
POST /cart
Content-Type: application/json

{
  "sessionId": "user-session-123"
}
```

#### Obtener carrito
```http
GET /cart/:sessionId
```

#### Agregar producto al carrito
```http
POST /cart/:sessionId/items
Content-Type: application/json

{
  "productId": "64a1b2c3d4e5f6g7h8i9j0k1",
  "quantity": 2,
  "price": 1200.00
}
```

#### Actualizar cantidad de producto en carrito
```http
PUT /cart/:sessionId/items/:productId
Content-Type: application/json

{
  "quantity": 5
}
```

#### Remover producto del carrito
```http
DELETE /cart/:sessionId/items/:productId
```

#### Limpiar carrito (vaciar items)
```http
DELETE /cart/:sessionId/clear
```

#### Eliminar carrito
```http
DELETE /cart/:sessionId
```

---

## Estructura del Proyecto

```
src/
├── categories/
│   ├── dto/
│   │   ├── create-category.dto.ts
│   │   └── update-category.dto.ts
│   ├── schemas/
│   │   └── category.schema.ts
│   ├── categories.controller.ts
│   ├── categories.service.ts
│   └── categories.module.ts
├── products/
│   ├── dto/
│   │   ├── create-product.dto.ts
│   │   └── update-product.dto.ts
│   ├── schemas/
│   │   └── product.schema.ts
│   ├── products.controller.ts
│   ├── products.service.ts
│   └── products.module.ts
├── cart/
│   ├── dto/
│   │   └── cart.dto.ts
│   ├── schemas/
│   │   └── cart.schema.ts
│   ├── cart.controller.ts
│   ├── cart.service.ts
│   └── cart.module.ts
├── config/
│   └── database.config.ts
├── app.module.ts
└── main.ts
```

---

## Respuestas de Error

La API devuelve los siguientes códigos de estado:

- `200 OK` - Solicitud exitosa
- `201 Created` - Recurso creado exitosamente
- `400 Bad Request` - Solicitud inválida
- `404 Not Found` - Recurso no encontrado
- `409 Conflict` - Conflicto (ej: categoría duplicada)
- `500 Internal Server Error` - Error del servidor

---

## Validaciones

### Categorías
- `name` - Requerido, debe ser único
- `description` - Opcional
- `active` - Opcional (default: true)

### Productos
- `name` - Requerido
- `price` - Requerido, debe ser >= 0
- `stock` - Opcional (default: 0)
- `sku` - Opcional
- `category` - Opcional (ID válido de MongoDB)
- `images` - Opcional (array de URLs)
- `active` - Opcional (default: true)

### Carrito
- `sessionId` - Requerido, identificador único de sesión
- `productId` - Requerido (ID válido de MongoDB)
- `quantity` - Requerido, debe ser >= 1
- `price` - Requerido, debe ser >= 0

---

## Notas Importantes

1. **MongoDB**: Asegúrate de que MongoDB esté ejecutándose en `localhost:27017` o configura la URL en `.env`

2. **Validación**: La API utiliza class-validator para validar los DTOs

3. **Poblamiento de datos**: Los productos se relacionan automáticamente con las categorías

4. **Cálculo de totales**: El carrito calcula automáticamente el total en base a los items

5. **Stock**: Al actualizar stock, se reduce automáticamente. Usa restoreStock para aumentar

---

## Pruebas con Postman o Thunder Client

Puedes importar los endpoints en Postman o Thunder Client para realizar pruebas rápidas de la API.
