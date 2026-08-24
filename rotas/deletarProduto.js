import bd from '../bd.js';

export default function deletarProduto(req, res) {
    const { id } = req.params;

    bd.query(
        'DELETE FROM produto WHERE id = ?',
        [id],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json({ erro: 'Erro ao deletar produto' });
            }

            res.json({
                mensagem: 'Produto deletado com sucesso'
            });
        }
    );
}