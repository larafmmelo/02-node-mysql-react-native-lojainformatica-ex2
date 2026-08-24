import mysql from 'mysql2';

const bd = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'loja_informatica'
});

bd.connect((erro) => {
    if (erro) {
        console.error('Erro no MySQL', erro);
    } else {
        console.log('Conectado ao MySQL com sucesso!');
    }
});

export default bd;