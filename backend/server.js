require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const invoiceRoutes = require('./routes/invoices');
// ... other route imports

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> console.log('Mongo connected'))
  .catch(err=> console.error(err));

app.use('/api/auth', authRoutes);
app.use('/api/invoices', invoiceRoutes);
// ... mount other routes

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('Server started on', PORT));
