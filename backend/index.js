
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// Cargar variables de entorno
require('dotenv').config({
  path: path.join(__dirname, 'config', '.env')
});

const app = express();

// ========================================
// CONFIGURACIÓN DE CORS
// ========================================

const origenesPermitidos = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5174',
  'http://localhost:5175',
  'http://127.0.0.1:5175',
  'http://127.0.0.1:3001',
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    // Permitir solicitudes sin origin (Postman, herramientas internas, etc.)
    if (!origin || origenesPermitidos.includes(origin)) {
      return callback(null, true);
    }

    console.log('Origen bloqueado por CORS:', origin);
    return callback(new Error('Origen no permitido por CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());

// ========================================
// CONEXIÓN A MONGODB
// ========================================

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB');
  })
  .catch(error => {
    console.error(
      'Error de conexión a MongoDB:',
      error.message
    );
  });

// ========================================
// RUTA PRINCIPAL
// ========================================

app.get('/', (req, res) => {
  res.send('Movu API está funcionando correctamente.');
});

// ========================================
// RUTAS DE TRANSPORTE
// ========================================

const Ruta = require('./models/rutas');

app.get('/api/rutas', async (req, res) => {
  try {
    const rutas = await Ruta.find();
    res.json(rutas);
  } catch (error) {
    console.error('Error al consultar rutas:', error);

    res.status(500).json({
      mensaje: 'Error al consultar las rutas'
    });
  }
});

// ========================================
// RUTAS DE LA API
// ========================================

app.use('/api/contacto', require('./routes/contacto'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/fav', require('./routes/fav'));
app.use('/api/historial', require('./routes/historial'));

// ========================================
// PRUEBAS DE FAVORITOS
// ========================================

app.get('/api/fav/prueba', (req, res) => {
  res.json({
    mensaje: 'La ruta de fav está funcionando'
  });
});

// ========================================
// ADMINISTRACIÓN
// ========================================

const verificarAdmin = require('./middleware/verificarAdmin');

app.get('/api/admin/prueba', verificarAdmin, (req, res) => {
  res.json({
    mensaje: 'Acceso de administrador autorizado',
    usuario: req.usuario.nombre
  });
});

app.use('/api/admin', require('./routes/admin'));

// ========================================
// NOVEDADES Y CHAT
// ========================================

app.use('/api/novedades', require('./routes/novedades'));
app.use('/api/chat', require('./routes/chat'));

// ========================================
// PRUEBA DEL SERVIDOR
// ========================================

app.get('/prueba-servidor', (req, res) => {
  res.send('Este es el servidor correcto');
});

// ========================================
// INICIAR SERVIDOR
// ========================================

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
  console.log('Orígenes permitidos:', origenesPermitidos);
});
