const express = require('express');
const { Pool } = require('pg');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

const pool = new Pool({
  user: process.env.DB_USER || 'jornal_user',
  host: process.env.DB_HOST || 'db',
  database: process.env.DB_NAME || 'jornal_db',
  password: process.env.DB_PASSWORD || 'senha123',
  port: 5432,
});

pool.query(`
  CREATE TABLE IF NOT EXISTS noticias (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    conteudo TEXT NOT NULL
  );
`).catch(err => console.error('Erro ao criar tabela:', err));

app.post('/noticias', async (req, res) => {
  const { titulo, conteudo } = req.body;
  try {
    await pool.query('INSERT INTO noticias (titulo, conteudo) VALUES ($1, $2)', [titulo, conteudo]);
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Erro ao salvar notícia.');
  }
});

app.get('/api/noticias', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM noticias ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).send('Erro ao buscar notícias.');
  }
});

app.listen(port, () => {
  console.log(`Jornal rodando na porta ${port}`);
});