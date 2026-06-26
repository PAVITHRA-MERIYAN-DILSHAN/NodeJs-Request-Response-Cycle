import express from 'express';

const app = express();
app.use(express.static('public'));
app.use(express.json());

app.get('/m', (req, res) => {
    console.log('m');

    const x = req.query.x;
    console.log(x);

    const d = {
        msg: 'hello!',
    };
    res.json(d);
});

app.post('/n', (req, res) => {
    console.log('n');

    const data = req.body;
    console.log(data.x);

     const d = {
        msg: 'hello!',
    };
    res.json(d);
});

app.listen(80);