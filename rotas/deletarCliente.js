import bd from '../bd.js';

export default function deletarCliente(req, res) {
    const { id } = req.params;

    bd.query(
        'DELETE FROM cliente WHERE id = ?',
        [id],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json({ erro: 'Erro ao deletar cliente' });
            }

            res.json({
                mensagem: 'Cliente deletado com sucesso'
            });
        }
    );
}