import express from 'express';
import cors from 'cors';
import bd from './bd.js';

import listarClientes from './rotas/listarClientes.js';
import cadastrarCliente from './rotas/cadastrarCliente.js';
import atualizarCliente from './rotas/atualizarCliente.js';
import deletarCliente from './rotas/deletarCliente.js';
import buscarCliente from './rotas/buscarCliente.js';

import listarProdutos from './rotas/listarProdutos.js';
import cadastrarProduto from './rotas/cadastrarProduto.js';
import atualizarProduto from './rotas/atualizarProduto.js';
import deletarProduto from './rotas/deletarProduto.js';
import buscarProduto from './rotas/buscarProduto.js';

import listarPedidos from './rotas/listarPedidos.js';
import cadastrarPedido from './rotas/cadastrarPedido.js';
import atualizarPedido from './rotas/atualizarPedido.js';
import deletarPedido from './rotas/deletarPedido.js';
import buscarPedido from './rotas/buscarPedido.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API da loja de informática funcionando!');
});

// CLIENTES
app.get('/clientes', listarClientes);
app.post('/clientes', cadastrarCliente);
app.put('/clientes/:id', atualizarCliente);
app.delete('/clientes/:id', deletarCliente);
app.get('/clientes/:id', buscarCliente);

// PRODUTOS
app.get('/produtos', listarProdutos);
app.post('/produtos', cadastrarProduto);
app.put('/produtos/:id', atualizarProduto);
app.delete('/produtos/:id', deletarProduto);
app.get('/produtos/:id', buscarProduto);

// PEDIDOS
app.get('/pedidos', listarPedidos);
app.post('/pedidos', cadastrarPedido);
app.put('/pedidos/:id', atualizarPedido);
app.delete('/pedidos/:id', deletarPedido);
app.get('/pedidos/:id', buscarPedido);

app.listen(3000, () => {
    console.log('API ativa na porta 3000');
});