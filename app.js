const express = require('express');
const db = require('./db');

const app = express();

// Permet de lire le JSON
app.use(express.json());


// ROUTE TEST
app.get('/', (req, res) => {
    res.send("API Blog fonctionne !");
});


// CREER UN ARTICLE
app.post('/api/articles', (req, res) => {
    const { titre, contenu, auteur, date, categorie, tags } = req.body;

    if (!titre || !auteur) {
        return res.status(400).json({ error: "Titre et auteur obligatoires" });
    }

    const sql = `INSERT INTO articles (titre, contenu, auteur, date, categorie, tags)
                 VALUES (?, ?, ?, ?, ?, ?)`;

    db.run(sql, [titre, contenu, auteur, date, categorie, tags], function(err) {
        if (err) return res.status(500).json(err);

        res.status(201).json({ id: this.lastID });
    });
});


// LIRE TOUS LES ARTICLES
app.get('/api/articles', (req, res) => {
    db.all("SELECT * FROM articles", [], (err, rows) => {
        if (err) return res.status(500).json(err);
        res.json(rows);
    });
});


// LIRE UN ARTICLE PAR ID
app.get('/api/articles/:id', (req, res) => {
    db.get("SELECT * FROM articles WHERE id = ?", [req.params.id], (err, row) => {
        if (!row) return res.status(404).json({ error: "Article non trouvé" });
        res.json(row);
    });
});
app.put('/api/articles/:id', (req, res) => {
    const { titre, contenu } = req.body;

    db.run(
        "UPDATE articles SET titre=?, contenu=? WHERE id=?",
        [titre, contenu, req.params.id],
        function(err) {
            if (err) return res.status(500).json(err);
            res.json({ message: "Article mis à jour" });
        }
    );
});
app.delete('/api/articles/:id', (req, res) => {
    db.run("DELETE FROM articles WHERE id=?", [req.params.id], function(err) {
        if (err) return res.status(500).json(err);
        res.json({ message: "Article supprimé" });
    });
});
app.get('/api/articles/search', (req, res) => {
    const query = `%${req.query.query}%`;

    db.all(
        "SELECT * FROM articles WHERE titre LIKE ? OR contenu LIKE ?",
        [query, query],
        (err, rows) => {
            res.json(rows);
        }
    );
});
// LANCER LE SERVEUR
app.listen(3000, () => {
    console.log("Serveur lancé sur http://localhost:3000");
});