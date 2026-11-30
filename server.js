const express = require('express');

const db = require('./db');

const app = express();

const PORT = 3000;

app.use(express.json())

app.use(express.static('public'))

app.get('/api/pets', (req, res) => {

    const pets = db.prepare('SELECT * FROM pets ORDER BY name').all();

    res.json(pets);
});


app.get('/api/pets/:id', (req, res) => {
    const pet = db.prepare('SELECT * FROM pets WHERE id = ?').get(req.params.id);

    if (!pet) return res.status(404).json({error: 'Pet not found' });

    res.json(pet)

})

app.listen(PORT, () => {
    console.log(`Pet Shop Running at http://localhost:${PORT}`);
})