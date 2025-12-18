# 🧪 Guía de Pruebas Rápidas

## Requisitos
- MongoDB ejecutándose en `localhost:27017`
- Servidor API ejecutándose en `http://localhost:3000`

## Pasos de Prueba

### 1. Verificar que la API está funcionando
```bash
curl http://localhost:3000/health
```
Respuesta esperada:
```json
{
  "status": "ok",
  "message": "API en funcionamiento"
}
```

### 2. Crear una categoría
```bash
curl -X POST http://localhost:3000/categories \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Electrónica",
    "description": "Productos electrónicos"
  }'
```

Guardar el ID de la categoría retornado (ej: `64a1b2c3d4e5f6g7h8i9j0k1`)

### 3. Crear un producto
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop Dell XPS",
    "description": "Laptop de alta gama",
    "price": 1299.99,
    "stock": 50,
    "sku": "LAPTOP-XPS-001",
    "category": "64a1b2c3d4e5f6g7h8i9j0k1"
  }'
```

Guardar el ID del producto retornado (ej: `64a1b2c3d4e5f6g7h8i9j0k2`)

### 4. Obtener todos los productos
```bash
curl http://localhost:3000/products?page=1&limit=10
```

### 5. Crear un carrito
```bash
curl -X POST http://localhost:3000/cart \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "user-session-123"
  }'
```

### 6. Agregar producto al carrito
```bash
curl -X POST http://localhost:3000/cart/user-session-123/items \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "64a1b2c3d4e5f6g7h8i9j0k2",
    "quantity": 2,
    "price": 1299.99
  }'
```

### 7. Obtener carrito
```bash
curl http://localhost:3000/cart/user-session-123
```

### 8. Buscar productos
```bash
curl "http://localhost:3000/products/search?q=laptop"
```

### 9. Actualizar cantidad en carrito
```bash
curl -X PUT http://localhost:3000/cart/user-session-123/items/64a1b2c3d4e5f6g7h8i9j0k2 \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": 5
  }'
```

### 10. Remover producto del carrito
```bash
curl -X DELETE http://localhost:3000/cart/user-session-123/items/64a1b2c3d4e5f6g7h8i9j0k2
```

## 📊 Usando Postman

1. Abre Postman
2. Haz clic en "Import"
3. Selecciona el archivo `postman-collection.json`
4. Ejecuta los requests de la colección

## 💡 Consejos

- Todos los IDs de MongoDB tienen formato ObjectId
- Los precios deben ser números
- El stock debe ser >= 0
- La búsqueda es case-insensitive
- Los errores de validación devuelven status 400

## 🐛 Solución de problemas

### Error: "Cannot connect to MongoDB"
- Verifica que MongoDB esté ejecutándose
- Comprueba la URL en `.env`

### Error: "ValidationError"
- Verifica que los datos cumplan con los tipos especificados en los DTOs
- Revisa la documentación API_DOCUMENTATION.md

### Error: "Not Found"
- Verifica que el ID sea válido
- Comprueba que el recurso exista en la base de datos
