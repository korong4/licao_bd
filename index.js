const express = require('express');
const app = express();

const mysql = require('mysql2');

// Middleware essencial para ler o JSON vindo do formulário (POST)
app.use(express.json());

// Serve a pasta 'site' onde estão os arquivos estáticos (HTML, CSS, JS)
app.use(express.static('site'));

// Conexão com o banco de dados (crie-o antes rodando o arquivo banco.sql)
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'ifsp',
    database: 'temp'
});

db.connect((erro) => {
    if (erro) {
        console.log(erro);
    } else {
        console.log('conectou!');
    }
});

// Rota GET: Devolve a lista inteira para a página principal
// O "AS descImagem" faz o nome da coluna bater com o atributo da classe ObraDeArte
app.get('/api/lista', (req, res) => {
    const sql = 'SELECT id, titulo, descricao, imagem, desc_imagem AS descImagem FROM obras ORDER BY id';

    db.query(sql, (erro, resultados) => {
        if (erro) {
            console.log(erro);
            return res.status(500).json({ erro: 'erro ao buscar dados' });
        }
        res.json(resultados);
    });
});

// Rota POST: Recebe uma nova obra do formulário e guarda no banco
app.post('/api/lista', (req, res) => {
    const { titulo, descricao, imagem, descImagem } = req.body;

    const sql = 'INSERT INTO obras (titulo, descricao, imagem, desc_imagem) VALUES (?, ?, ?, ?)';

    db.query(sql, [titulo, descricao, imagem, descImagem], (erro, resultado) => {
        if (erro) {
            console.log(erro);
            return res.status(500).json({ erro: 'erro ao salvar a obra' });
        }
        res.json({ status: 'sucesso', id: resultado.insertId });
    });
});

// Inicia o servidor na porta 3000
app.listen(3000, () => {
    console.log('🚀 Servidor escutando em http://localhost:3000');
});
