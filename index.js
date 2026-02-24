const express = require('express');
const app = express();
app.use(express.json());

let produtos = [
    { id: 1, nome: "Temaki Completo", preco: 35.50},
    { id: 2, nome: "Combinado 20 Peças", preco: 85.00}
    
];
//listar produtos 
app.get('/produtos', (req, res) => {
    res.json(produtos);
});

app.post('/produtos', (req, res) => {
    const { nome, preco } = req.body;
    if (!nome || typeof preco !== 'number' || preco <= 0) {
        return res.status(400).json({ erro: 'Nome e preço válidos são obrigatórios.' });
    }
    const novoProduto = { id: produtos.length + 1, nome, preco };
    produtos.push(novoProduto);
    res.status(201).json(novoProduto);
});
app.put('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, preco } = req.body;

    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({ erro: "Produto não encontrado" });
    }

    if (nome) produto.nome = nome;
    if (preco) produto.preco = preco;

    res.json(produto);
});

app.delete('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = produtos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ erro: "Produto não encontrado" });
    }

    produtos.splice(index, 1);

    res.json({ mensagem: "Produto removido com sucesso" });
});

let sobremesa = ["Mochi de Morango", "Mochi de Matchá", "Dorayaki"];
let bebidas = ["Água Mineral", "Refrigerante", "Chá verde"];
let sushi = ["Combinado Sushi", "Sushi Hot", "Niguiri Variado (10 un)"];
let temakis = ["Temaki Salmão", "Temaki Filadélfia", "Temaki Camarão"];

//GET Categorias
let categorias = ["sobremesa", "bebidas", "sushi", "temakis"];

app.get('/categorias', (req, res) => {
    res.json(categorias);
});

//POST Categorias
app.post('/categorias', (req, res) => {
    const { nome } = req.body;
    categorias.push(nome);
    res.status(201).json({ nome });
});

// Rota para filtrar produtos por categoria
app.get('/produtos/categoria/:nome', (req, res) => {
    const { nome } = req.params;
    const filtrados = produtos.filter(p => p.categoria === nome);
    res.json(filtrados);
});


app.listen(3000, () => console.log("http://localhost:3000"));
