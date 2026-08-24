import bd from '../bd.js';

export default function atualizarCliente(req, res) {
    const { id } = req.params;
    const { nome, email, data_cadastro } = req.body;

    const sql = `
        UPDATE cliente
        SET nome = ?, email = ?, data_cadastro = ?
        WHERE id = ?
    `;

    bd.query(sql, [nome, email, data_cadastro, id], (erro, resultado) => {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao atualizar cliente' });
        }

        res.json({
            mensagem: 'Cliente atualizado com sucesso'
        });
    });
}