import bd from '../bd.js';

export default function cadastrarCliente(req, res) {
    const { nome, email, data_cadastro } = req.body;

    const sql = `
        INSERT INTO cliente (nome, email, data_cadastro)
        VALUES (?, ?, ?)
    `;

    bd.query(sql, [nome, email, data_cadastro], (erro, resultado) => {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao cadastrar cliente' });
        }

        res.status(201).json({
            mensagem: 'Cliente cadastrado com sucesso',
            id: resultado.insertId
        });
    });
}