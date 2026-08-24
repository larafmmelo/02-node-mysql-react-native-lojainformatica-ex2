import bd from '../bd.js';

export default function buscarPedido(req, res) {
    const { id } = req.params;

    bd.query(
        'SELECT * FROM pedido WHERE id = ?',
        [id],
        (erro, resultados) => {
            if (erro) {
                return res.status(500).json({
                    erro: 'Erro ao buscar pedido'
                });
            }

            if (resultados.length === 0) {
                return res.status(404).json({
                    mensagem: 'Pedido não encontrado'
                });
            }

            res.json(resultados[0]);
        }
    );
}