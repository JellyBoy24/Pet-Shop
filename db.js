const Database = require('better-sqlite3')

const db = new Database('pets.db')

db.exec(`
    CREATE TABLE IF NOT EXISTS pets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    species TEXT NOT NULL,
    age INTEGER NOT NULL,
    price REAL NOT NULL,
    available INTEGER NOT NULL DEFAULT 1
    )`
);

const count = db.prepare('SELECT COUNT(*) AS total FROM pets').get()

if (count.total === 0) {
    const insert = db.prepare(
        `INSERT INTO pets (name, species, age, price, available) VALUES (?, ?, ?, ?, ?)`
    )
    insert.run('Bella', 'Dog', 2, 150, 1)
    insert.run('Milo', 'Cat', 1, 80, 1)
}

module.exports = db;