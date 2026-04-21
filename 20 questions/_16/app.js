
// Write a Node.js script to create a web application using 
// the Express framework that handles different routes (Home, About, Contact).


// Import the express module
// Note: You must run 'npm install express' before running this
const express = require('express');
const app = express();
const port = 3000;

// Route for the Home page
app.get('/', (req, res) => {
    res.send('<h1>Home Page</h1><p>Welcome to the Express.js Server!</p>');
});

// Route for the About page
app.get('/about', (req, res) => {
    res.send('<h1>About Us</h1><p>This is the About section for Assignment 16.</p>');
});

// Route for the Contact page
app.get('/contact', (req, res) => {
    res.send('<h1>Contact Us</h1><p>Email: student@imed.edu.in</p>');
});

// Start the server
app.listen(port, () => {
    console.log(`Express app listening at http://localhost:${port}`);
});