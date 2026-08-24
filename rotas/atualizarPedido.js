import bd from '../bd.js';

export default function atualizarPedido(req, res) {
    const { id } = req.params;
    const { id_cliente, id_produto, data_pedido, quantidade } = req.body;

    const sql = `
        UPDATE pedido
        SET id_cliente = ?, id_produto = ?, data_pedido = ?, quantidade = ?
        WHERE id = ?
    `;

    bd.query(
        sql,
        [id_cliente, id_produto, data_pedido, quantidade, id],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json({
                    erro: 'Erro ao atualizar pedido'
                });
            }

            res.json({
                mensagem: 'Pedido atualizado com sucesso'
            });
        }
    );
}