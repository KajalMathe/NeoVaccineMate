const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const { startScheduler } = require('./services/scheduler'); // 1. Import the scheduler
require('dotenv').config();

const app = express();

// Connect to Database
connectDB();

// Initialize Middleware
app.use(cors());
app.use(express.json());

// --- Define All API Routes ---
app.get('/', (req, res) => res.send('NeoVaccineMate API is running...'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/children', require('./routes/children'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/users', require('./routes/users'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/settings', require('./routes/settings'));

const PORT = process.env.PORT || 5000;

// Start the server and THEN start the scheduler
app.listen(PORT, () => {
    console.log(`🚀 Server started on port ${PORT}`);
    startScheduler(); // <-- 2. START the scheduler from inside the callback
});