const express = require('express');
const app = express();
const PORT = 8000;

app.get('/',(req, res) => {
    res.send("Welcome to the Home Page!");
});

app.listen(PORT, () => {
    console.log("Server is listening on port 8000");
})

app.use(express.static('public'));

app.get('/about', (req, res) => {
    res.send('This is a simple Express.js app for beginners.');
});

app.post('/echo', express.json(), (req, res) => {
    res.json({ received: req.body });
});

app.get('/users/:id', (req, res) => {
    const userId = req.params.id;
    const showDetails = req.query.details === 'true';
    res.json({ userId, showDetails });
});

app.use((req, res) => {
    res.status(404).send('404 Not Found');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something went wrong!');
});

app.get("/students", (req, res) => {
    const branch = req.query.branch;
    const foundstudents = studentsData.filter(student => student.branch === branch);
    res.json(foundstudents);
});