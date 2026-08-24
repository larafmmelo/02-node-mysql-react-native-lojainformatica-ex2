import bd from '../bd.js';

export default function buscarProduto(req, res) {
    const { id } = req.params;

    bd.query(
        'SELECT * FROM produto WHERE id = ?',
        [id],
        (erro, resultados) => {
            if (erro) {
                return res.status(500).json({ erro: 'Erro ao buscar produto' });
            }

            if (resultados.length === 0) {
                return res.status(404).json({
                    mensagem: 'Produto não encontrado'
                });
            }

            res.json(resultados[0]);
        }
    );
}