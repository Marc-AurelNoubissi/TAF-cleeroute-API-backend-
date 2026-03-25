const sqlite3 = require('sqlite3').verbose();

// Créer ou ouvrir la base de données
const db = new sqlite3.Database('./blog.db');

// Créer la table articles si elle n'existe pas
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS articles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titre TEXT,
            contenu TEXT,
            auteur TEXT,
            date TEXT,
            categorie TEXT,
            tags TEXT
        )
    `);
});

module.exports = db;