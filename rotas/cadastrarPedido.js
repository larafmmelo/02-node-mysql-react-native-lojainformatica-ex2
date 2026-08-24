import bd from '../bd.js';

export default function cadastrarPedido(req, res) {
    const { id_cliente, id_produto, data_pedido, quantidade } = req.body;

    const sql = `
        INSERT INTO pedido
        (id_cliente, id_produto, data_pedido, quantidade)
        VALUES (?, ?, ?, ?)
    `;

    bd.query(
        sql,
        [id_cliente, id_produto, data_pedido, quantidade],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json({
                    erro: 'Erro ao cadastrar pedido'
                });
            }

            res.status(201).json({
                mensagem: 'Pedido cadastrado com sucesso',
                id: resultado.insertId
            });
        }
    );
}