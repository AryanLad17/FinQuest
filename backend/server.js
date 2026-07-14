const express = require('express');
const cors = require('cors');
const db = require('./config/db');
require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const app = express();

app.use(cors());
app.use(express.json());

// Import Routes
const authRoutes = require('./routes/authRoutes');
const accountRoutes = require('./routes/accountRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const budgetRoutes = require('./routes/budgetRoutes');
const goalRoutes = require('./routes/goalRoutes');
const gameRoutes = require('./routes/gameRoutes');

// Register Routes
app.use('/api/auth', authRoutes);
app.use('/api/accounts', accountRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/budgets', budgetRoutes);
app.use('/api/goals', goalRoutes);
app.use('/api/game', gameRoutes);

// Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'FinQuest Backend API is running' });
});

// Test DB connection on startup
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        const [rows] = await db.query('SELECT 1');
        console.log('✅ MySQL connected successfully');
    } catch (err) {
        console.error('❌ MySQL connection failed:', err.message);
        process.exit(1);
    }

    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
    });
}

startServer();
