const express = require('express');
const app = express();

// Set EJS as the view engine
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    // Data that would usually come from a database
    const productList = [
        { name: "Laptop", price: 55000 },
        { name: "Wireless Mouse", price: 800 },
        { name: "Gaming Keyboard", price: 2500 },
        { name: "Monitor", price: 12000 }
    ];

    // Render the 'index.ejs' file and pass data to it
    res.render('index', {
        storeName: "Tech Gadget Store",
        date: new Date().toDateString(),
        products: productList
    });
});

app.listen(3000, () => {
    console.log("EJS Server running at http://localhost:3000");
});