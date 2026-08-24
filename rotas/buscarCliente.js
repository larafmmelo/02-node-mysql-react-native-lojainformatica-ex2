import bd from '../bd.js';

export default function buscarCliente(req, res) {
    const { id } = req.params;

    bd.query(
        'SELECT * FROM cliente WHERE id = ?',
        [id],
        (erro, resultados) => {
            if (erro) {
                return res.status(500).json({ erro: 'Erro ao buscar cliente' });
            }

            if (resultados.length === 0) {
                return res.status(404).json({
                    mensagem: 'Cliente não encontrado'
                });
            }

            res.json(resultados[0]);
        }
    );
}