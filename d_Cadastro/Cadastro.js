const Sequelize = require("sequelize");
const connection = require("../database/database");

const Cadastro = connection.define('cadastros', {
    nome: {
        type: Sequelize.STRING,
        allowNull: false
    },

    email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
    },

    senha: {
        type: Sequelize.STRING,
        allowNull: false
    },

    dataCadastro: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW
    },

});

Cadastro.sync({ force: false }) // Não recriar a tabela se ela já existir
    .then(() => {
        console.log('Tabela "cadastros" verificada com sucesso!');
    })
    .catch((err) => {
        console.error('Erro ao verificar a tabela cadastros:', err);
    });

module.exports = Cadastro;
