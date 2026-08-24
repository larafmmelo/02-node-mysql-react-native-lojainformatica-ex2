import bd from '../bd.js';

export default function listarProdutos(req, res) {
    bd.query('SELECT * FROM produto', (erro, resultados) => {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao listar produtos' });
        }

        res.json(resultados);
    });
}