const express = require('express');
const app = express();
const port = 3000;

const quotes = require('./quotes.json');

app.get('/', (req, res) => {
    res.json({ message: "Server is running!", quotes });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
