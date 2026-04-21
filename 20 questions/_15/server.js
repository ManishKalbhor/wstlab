
// Write a Node.js to create a basic server.




// Import the built-in HTTP module
const http = require('http');

// Define the hostname and port
const hostname = '127.0.0.1'; // Localhost
const port = 3000;

// Create the server
const server = http.createServer((req, res) => {
    // Set the response HTTP header with HTTP status and Content-Type
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');

    // Send the response body
    res.write('<h1>Welcome to My Node.js Server</h1>');
    res.write('<p>This is Assignment 15 for MCA Sem-II.</p>');
    res.write('<p>Server is running successfully!</p>');
    
    // End the response
    res.end();
});

// Make the server listen on the defined port
server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
    console.log('Press Ctrl+C to stop the server.');
});