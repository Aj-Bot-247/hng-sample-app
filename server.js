const express = require('express');
const app = express();
// The application is explicitly set to listen on port 3000.
// This is the number you need for the "Application Port" prompt!
const PORT = 3000;

app.get('/', (req, res) => {
    const visitorName = req.query.visitor_name || 'Guest';
    const now = new Date();
    const greeting = `Hello, ${visitorName}! Welcome to the HNG Stage 1 Sample App. The time is ${now.toTimeString()}.`;
    
    // Simulate a simple JSON response similar to an API task
    res.json({
        message: greeting,
        timestamp: now.toISOString(),
        internal_port: PORT
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on internal port ${PORT}`);
});
