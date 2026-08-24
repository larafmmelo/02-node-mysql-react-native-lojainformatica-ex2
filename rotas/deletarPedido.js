import bd from '../bd.js';

export default function deletarPedido(req, res) {
    const { id } = req.params;

    bd.query(
        'DELETE FROM pedido WHERE id = ?',
        [id],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json({
                    erro: 'Erro ao deletar pedido'
                });
            }

            res.json({
                mensagem: 'Pedido deletado com sucesso'
            });
        }
    );
}