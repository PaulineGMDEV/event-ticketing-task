
const express = require('express');
const fs = require('fs');

const app = express();

app.use(express.json());

// Load database
const data = JSON.parse(fs.readFileSync('./db.json', 'utf8'));

app.locals.data = data;

// Import routes
const userRoutes = require('./routes/userRoutes');
const eventRoutes = require('./routes/eventRoutes');
const ticketRoutes = require('./routes/ticketRoutes');

// Register routes
app.use('/api/users', userRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/tickets', ticketRoutes);

// Default route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the Event Ticketing System API'
    });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
