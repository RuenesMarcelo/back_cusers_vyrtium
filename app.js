require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', authRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(3200, () => console.log('✅ Servidor corriendo en http://localhost:3200')))
  .catch(err => console.error('❌ Error de conexión a MongoDB:', err));