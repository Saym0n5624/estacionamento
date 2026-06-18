const estacionamentoModel = require('../model/estacionamento.model');
// aqui está importando o model
const addTarefa = (req, res) => {
    res.end("Adicionar dados");
};

// essa variavel contém os dados 
const mostrarTarefa = (req, res) => {
    estacionamentoModel.readAllEstacionamento().then((informacao) => {
        res.render("index", { title: "principal", informacao: informacao });
    });
};

const deletarTarefa = (req, res) => {
    res.end("Deletar dados");
};

const alterarTarefa = (req, res) => {
    res.end("Alterar dados");
};

// aqui está exportando as váriaveis
module.exports = {
    addTarefa,
    mostrarTarefa,
    deletarTarefa,
    alterarTarefa,
}