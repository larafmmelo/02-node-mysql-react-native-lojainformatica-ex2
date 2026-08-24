import bd from '../bd.js';

export default function atualizarProduto(req, res) {
    const { id } = req.params;
    const { nome, preco, estoque } = req.body;

    const sql = `
        UPDATE produto
        SET nome = ?, preco = ?, estoque = ?
        WHERE id = ?
    `;

    bd.query(sql, [nome, preco, estoque, id], (erro, resultado) => {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao atualizar produto' });
        }

        res.json({
            mensagem: 'Produto atualizado com sucesso'
        });
    });
}