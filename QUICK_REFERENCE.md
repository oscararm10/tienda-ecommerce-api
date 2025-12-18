# 🚀 Referencia Rápida de Comandos

## Instalación y Setup

```bash
# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env

# Editar .env con tu URL de MongoDB
# MONGODB_URI=mongodb://localhost:27017/tienda-ecommerce
```

## Desarrollo

```bash
# Iniciar en modo desarrollo (con reinicio automático)
npm run start:dev

# Iniciar en modo debug
npm run start:debug

# Iniciar en producción
npm run start:prod
```

## Build y Compilación

```bash
# Compilar TypeScript
npm run build

# Limpiar y reconstruir
rm -rf dist && npm run build
```

## Testing

```bash
# Tests unitarios
npm test

# Tests en modo watch
npm run test:watch

# Tests con cobertura
npm run test:cov

# Tests E2E
npm run test:e2e
```

## Linting y Formato

```bash
# Ejecutar ESLint y arreglar errores
npm run lint

# Formatear código con Prettier
npm run format
```

---

## 📍 Endpoints Rápidos

### Health Check
```
GET http://localhost:3000/health
```

### Categorías
```
POST   /categories                    # Crear
GET    /categories                    # Listar todas
GET    /categories/:id                # Obtener por ID
PUT    /categories/:id                # Actualizar
DELETE /categories/:id                # Eliminar
```

### Productos
```
POST    /products                     # Crear
GET     /products                     # Listar (paginación)
GET     /products/search?q=...        # Buscar
GET     /products/category/:id        # Por categoría
GET     /products/:id                 # Por ID
PUT     /products/:id                 # Actualizar
PUT     /products/:id/stock           # Actualizar stock
DELETE  /products/:id                 # Eliminar
```

### Carrito
```
POST    /cart                         # Crear
GET     /cart/:sessionId              # Obtener
POST    /cart/:sessionId/items        # Agregar
PUT     /cart/:sessionId/items/:productId   # Actualizar cantidad
DELETE  /cart/:sessionId/items/:productId   # Remover
DELETE  /cart/:sessionId/clear        # Vaciar
DELETE  /cart/:sessionId              # Eliminar
```

---

## 📝 Ejemplos de Request

### Crear Categoría
```bash
curl -X POST http://localhost:3000/categories \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Electrónica",
    "description": "Productos electrónicos"
  }'
```

### Crear Producto
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "description": "Laptop gaming",
    "price": 1299.99,
    "stock": 10,
    "category": "ID_DE_CATEGORIA"
  }'
```

### Agregar al Carrito
```bash
curl -X POST http://localhost:3000/cart/session-123/items \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "ID_DEL_PRODUCTO",
    "quantity": 2,
    "price": 1299.99
  }'
```

---

## 🔧 Configuración

### Variables de Entorno (.env)
```env
MONGODB_URI=mongodb://localhost:27017/tienda-ecommerce
PORT=3000
```

### MongoDB Local
```bash
# En Windows
mongod

# En macOS con Homebrew
brew services start mongodb-community

# Conectar a MongoDB
mongosh
use tienda-ecommerce
db.categories.find()
db.products.find()
db.carts.find()
```

### MongoDB Atlas (Nube)
```env
MONGODB_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/tienda-ecommerce
```

---

## 📊 Estructura de Datos

### Category
```json
{
  "_id": ObjectId,
  "name": "string (unique)",
  "description": "string",
  "active": "boolean (default: true)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Product
```json
{
  "_id": ObjectId,
  "name": "string",
  "description": "string",
  "price": "number",
  "stock": "number",
  "sku": "string",
  "category": "ObjectId (ref: Category)",
  "images": ["string"],
  "active": "boolean",
  "rating": "number",
  "reviewCount": "number",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Cart
```json
{
  "_id": ObjectId,
  "sessionId": "string (unique)",
  "items": [
    {
      "product": "ObjectId (ref: Product)",
      "quantity": "number",
      "price": "number"
    }
  ],
  "total": "number",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## 🎯 Validaciones Importantes

- Categoría: `name` es único
- Producto: `price >= 0`, `stock >= 0`
- Carrito: `quantity >= 1`, `price >= 0`
- SessionId: Debe ser único por carrito

---

## 📚 Documentos Principales

- [README.md](README.md) - Guía completa
- [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - Endpoints detallados
- [QUICK_START.md](QUICK_START.md) - Pruebas rápidas
- [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) - Resumen técnico

---

## 🆘 Troubleshooting

### Error: Cannot connect to MongoDB
```bash
# Verificar que MongoDB esté ejecutándose
mongosh

# O verificar la URL en .env
MONGODB_URI=mongodb://localhost:27017/tienda-ecommerce
```

### Error: Port 3000 already in use
```bash
# Cambiar puerto en .env
PORT=3001

# O matar el proceso en el puerto 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Error: ValidationError
```bash
# Verificar los DTOs en src/*/dto/
# Los datos deben cumplir con los tipos especificados
```

---

## 🎓 Tips de Desarrollo

1. **Hot Reload**: Usa `npm run start:dev` para reinicio automático
2. **Debug**: Usa `npm run start:debug` y VS Code Debugger
3. **Tipos**: Todos los archivos tienen tipado completo
4. **Validación**: Los DTOs validan automáticamente
5. **CORS**: Ya está configurado para todas las rutas

---

**¡Listo para empezar! 🚀**
