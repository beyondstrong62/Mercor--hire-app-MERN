const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

let candidates = [];
app.post('/upload', (req, res) => {
    candidates = req.body;
    res.status(200).send({ message: 'Candidates uploaded successfully' });
});
app.get('/candidates', (req, res) => {
    res.status(200).send(candidates);
});


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});