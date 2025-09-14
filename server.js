const jsonServer = require('json-server');
const cors = require('cors');

const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

// Configurar CORS para permitir peticiones desde cualquier origen
server.use(cors({
  origin: true,
  credentials: true
}));

// Middleware para parsear JSON
server.use(middlewares);

// Usar el router de json-server
server.use(router);

// Configurar el puerto (usar variable de entorno o puerto por defecto)
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`🚀 Servidor JSON ejecutándose en el puerto ${PORT}`);
  console.log(`📊 API disponible en: http://localhost:${PORT}`);
  console.log(`📋 Endpoints disponibles:`);
  console.log(`   GET    /heroes - Obtener todos los héroes`);
  console.log(`   GET    /heroes/:id - Obtener héroe por ID`);
  console.log(`   POST   /heroes - Crear nuevo héroe`);
  console.log(`   PUT    /heroes/:id - Actualizar héroe`);
  console.log(`   DELETE /heroes/:id - Eliminar héroe`);
});

// Manejo de errores
server.on('error', (err) => {
  console.error('❌ Error en el servidor:', err);
});

// Manejo de cierre graceful
process.on('SIGTERM', () => {
  console.log('🛑 Cerrando servidor...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('🛑 Cerrando servidor...');
  process.exit(0);
});
