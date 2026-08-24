import bd from '../bd.js';

export default function listarPedidos(req, res) {
    bd.query('SELECT * FROM pedido', (erro, resultados) => {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao listar pedidos' });
        }

        res.json(resultados);
    });
}