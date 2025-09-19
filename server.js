const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/apartments', require('./routes/apartments'));
app.use('/api/staff', require('./routes/staff'));
app.use('/api/tenants', require('./routes/tenants'));
app.use('/api/flats', require('./routes/flats'));
app.use('/api/transactions', require('./routes/transactions'));
app.use('/api/visitors', require('./routes/visitors'));
app.use('/api/parking', require('./routes/parking'));

// Health check
app.get('/api/health', (req, res) => {
    res.json({ message: 'Server is running', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});