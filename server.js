const express = require('express');

const db = require('./db');

const app = express();

const PORT = 3000;

function validatePet(pet) {
    if (!pet.name || pet.name.trim() === '') return 'Name is required';

    if (!pet.species || pet.species.trim() === '') return 'Species is required';

    if (isNaN(pet.age) || Number(pet.age) < 0) return 'Age must be 0 or more';

    if(isNaN(pet.price) || Number(pet.price) <= 0) return 'Price must be more than 0'

    return null
}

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



app.post('/api/pets', (req, res) => {

    const error = validatePet(req.body);

    if (error) return res.status(400).json({ error: error });

    const result = db.prepare('INSERT INTO pets (name, species, age, price, available) VALUES (?, ?, ?, ?, ?)')
    .run(req.body.name, req.body.species, req.body.age, req.body.price, req.body.available ? 1 : 0);

    res.status(201).json({ id: result.lastInsertRowid });
});


app.put('/api/pets/:id', (req, res) => {
    const error = validatePet(req.body);
    if (error) return res.status(400).json({ error: error });

    const result = db.prepare('UPDATE pets SET name = ?, species = ?, age = ?, price = ?, available = ? WHERE id = ?')
    .run(req.body.name, req.body.species, req.body.age, req.body.price, req.body.available ? 1 : 0, req.params.id);

    if (result.changes === 0) return res.status(404).json({ error: 'Pet not found' });

    res.json({ message: 'Pet updated' });
});


app.delete('/api/pets/:id', (req, res) => {
    const result = db.prepare('DELETE FROM pets WHERE id = ?').run(req.params.id);

    if (result.changes === 0) return res.status(404).json({ error: 'Pet not found' });

    res.json({ message: 'Pet deleted' });
});


app.listen(PORT, () => {
    console.log(`Pet Shop Running at http://localhost:${PORT}`);
})