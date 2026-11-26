const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hello Node.js');
});

app.listen(3000, () => {
    console.log("Server stated: 3000");
});

app.use((req, res, next) => {
    console.log(
        `${req.method} ${req.url}`
    );

    next();
});

app.get("/users/:id", (req, res) => {
    const userId = req.params.id;

    res.json({
        id: userId,
    });
});

app.get("/users", (req, res) => {
    const name = req.query.name;

    res.json({
        name: name,
    });
});

app.use(express.json());

app.post("/users", (req, res) => {
    const name = req.body.name;

    res.status(201).json({
        name: name,
    });
});
