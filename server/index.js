const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3002;

// Enable ALL CORS
app.use(cors({ origin: '*' }));
app.use(bodyParser.json());

// Request Logger
app.use((req, res, next) => {
    console.log(`[REQUEST] ${req.method} ${req.url}`);
    next();
});

app.use('/api', apiRoutes);

app.get('/', (req, res) => {
    console.log('Root hit');
    res.send('Ayurvedic Supply Chain Notary Node Running');
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Use http://localhost:${PORT}/api/chain to see the ledger`);
});

// Force keep-alive
setInterval(() => {
    console.log('[DEBUG] Heartbeat - Server is alive');
}, 5000);

process.on('exit', (code) => {
    console.log(`[DEBUG] Process exiting with code: ${code}`);
});

process.on('SIGINT', () => {
    console.log('[DEBUG] Received SIGINT');
    process.exit();
});

process.on('uncaughtException', (err) => {
    console.error('[ERROR] Uncaught Exception:', err);
});

