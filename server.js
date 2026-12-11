
const express = require('express');
const fs = require('fs');

const app = express();

app.use(express.json());

// Load data from db.json
const data = JSON.parse(fs.readFileSync('./db.json', 'utf8'));

app.locals.data = data;


// Routes
//users
const userRoutes = require('./routes/userRoutes');

app.use('/api/users', userRoutes);

//event
const eventRoutes = require('./routes/eventRoutes');

app.use('/api/events', eventRoutes);







const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
