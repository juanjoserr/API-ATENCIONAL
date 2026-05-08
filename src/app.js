const express = require('express');
const cors = require('cors');
const contactoRoutes = require('./routes/contactoRoutes');
const clienteRoutes = require('./routes/clienteRoutes');
const errorHandler = require('./middleware/errorMiddleware');
const requestLogger = require('./middleware/requestLogger');

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.use('/api/contactos', contactoRoutes);
app.use('/api/clientes', clienteRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'API Atención Total está en línea' });
});

app.use((req, res, next) => {
  const error = new Error('Ruta no encontrada');
  error.status = 404;
  next(error);
});

app.use(errorHandler);

module.exports = app;
