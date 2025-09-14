# Heroes API Server

API REST para datos de héroes usando json-server y Node.js, optimizada para despliegue en Render.

## 🚀 Características

- API REST completa con json-server
- CORS configurado para peticiones desde cualquier origen
- Optimizado para despliegue en Render
- Manejo de errores y cierre graceful
- Logs informativos

## 📋 Endpoints Disponibles

- `GET /heroes` - Obtener todos los héroes
- `GET /heroes/:id` - Obtener héroe por ID
- `POST /heroes` - Crear nuevo héroe
- `PUT /heroes/:id` - Actualizar héroe
- `DELETE /heroes/:id` - Eliminar héroe

## 🛠️ Instalación Local

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar servidor:
```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`

## 🌐 Despliegue en Render

### Configuración en Render:

1. **Build Command**: `npm install`
2. **Start Command**: `npm start`
3. **Node Version**: 18.x o superior

### Variables de Entorno:
- `PORT`: Render lo configurará automáticamente

### Pasos para desplegar:

1. Conecta tu repositorio de GitHub a Render
2. Selecciona "Web Service"
3. Configura:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Node Version**: 18.x
4. Despliega

## 📊 Estructura de Datos

Los héroes tienen la siguiente estructura:

```json
{
  "id": "string",
  "name": "string",
  "alias": "string", 
  "house": "string",
  "ageAppearance": "number",
  "description": "string",
  "fullDescription": "string",
  "image": "string"
}
```

## 🔧 Desarrollo

Para desarrollo local con recarga automática:

```bash
npm run dev
```

## 📝 Notas

- El servidor usa el puerto definido en la variable de entorno `PORT` o 3000 por defecto
- CORS está configurado para permitir peticiones desde cualquier origen
- Los datos se almacenan en `db.json`
