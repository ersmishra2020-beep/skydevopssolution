const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to Pushpa Dental Clinic 🦷');
});

// Example API (appointment)
app.post('/appointment', (req, res) => {
    const { name, date } = req.body;
    console.log("New Appointment:", name, date);

    res.send(`Appointment booked for ${name} on ${date}`);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});