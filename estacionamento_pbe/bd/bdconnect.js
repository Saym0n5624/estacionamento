// Carrega as variáveis definidas no arquivo .env para dentro do process.env
require("dotenv").config();

// Importa a biblioteca oficial do MariaDB para utilização no Node.js
const mariadb = require("mariadb");

// Cria um conjunto de conexões reutilizáveis com o banco de dados.
// Isso evita criar uma nova conexão a cada requisição, tornando a aplicação mais eficiente.
const pool = mariadb.createPool({
    host: process.env.DBHOST,      // Endereço onde o banco está hospedado
    user: process.env.DBUSER,      // Usuário utilizado para autenticação
    password: process.env.DBPASS,  // Senha do usuário do banco
    database: process.env.DBNAME,  // Banco de dados que será utilizado
    connectionLimit: 5,            // Quantidade máxima de conexões simultâneas
});

// Função responsável por executar comandos SQL no banco de dados
// query: instrução SQL | params: valores enviados para a consulta (opcional)
async function executarQuery(query, params = []) {
    console.log(
        "============================================================================"
    );
    console.log("dbconnect.js", "executarQuery()");
    
    // Exibe no terminal a consulta e os parâmetros recebidos para auxiliar na depuração
    console.log(arguments);

    let conn; // Armazena temporariamente a conexão obtida do pool
    try {
        // Solicita uma conexão disponível ao pool
        conn = await pool.getConnection();

        // Executa a instrução SQL e guarda o retorno na variável rows
        const rows = await conn.query(query, params);

        console.log(
            "============================================================"
        );
        
        // Devolve o resultado da consulta para quem chamou a função
        return rows;

    } catch (err) {
        // Caso ocorra algum problema durante a execução, exibe o erro no console
        console.error("erro ao executar query:", err);
        throw err; // Encaminha o erro para a camada que chamou a função

    } finally {
        // Este bloco é executado independentemente do resultado.
        // Se houver uma conexão ativa, ela é devolvida ao pool para reutilização.
        if (conn) conn.release();
    }
}

// Disponibiliza a função para ser utilizada em outras partes do sistema
module.exports = { executarQuery };