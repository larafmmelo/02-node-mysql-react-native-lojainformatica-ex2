import bd from '../bd.js';

export default function cadastrarProduto(req, res) {
    const { nome, preco, estoque } = req.body;

    const sql = `
        INSERT INTO produto (nome, preco, estoque)
        VALUES (?, ?, ?)
    `;

    bd.query(sql, [nome, preco, estoque], (erro, resultado) => {
        if (erro) {
            return res.status(500).json({ 
                erro: 'Erro ao cadastrar produto' 
            });
        }

        res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso',
            id: resultado.insertId
        });
    });
}