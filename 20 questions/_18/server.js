const express = require('express');
const path = require('path');
const app = express();

// Middleware to parse URL-encoded data (from HTML forms)
app.use(express.urlencoded({ extended: true }));

// Serve the HTML file when user visits localhost:3000
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'feedback.html'));
});

// Handle the POST request sent by the form
app.post('/submit-feedback', (req, res) => {
    // Extracting data from req.body (keys match the 'name' attribute in HTML)
    const name = req.body.studentName;
    const msg = req.body.message;

    // Sending a dynamic response back to the browser
    res.send(`
        <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
            <h1 style="color: #27ae60;">Feedback Received!</h1>
            <p><strong>Thank you, ${name}!</strong></p>
            <p>We have recorded your message: <em>"${msg}"</em></p>
            <br>
            <a href="/">Go Back to Form</a>
        </div>
    `);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});