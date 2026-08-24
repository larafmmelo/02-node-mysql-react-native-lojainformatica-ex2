import bd from '../bd.js';

export default function listarClientes(req, res) {
    bd.query('SELECT * FROM cliente', (erro, resultados) => {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao listar clientes' });
        }

        res.json(resultados);
    });
}