require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/delegates', require('./routes/delegates'));
app.use('/api', require('./routes/actions'));          // registration, entry, kit, coupon
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/logs', require('./routes/logs'));
app.use('/api/admin', require('./routes/admin'));

// Health check
app.get('/health', (_, res) => res.json({ status: 'ok', app: 'IDEATOR Control' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`IDEATOR Control server running on port ${PORT}`));
