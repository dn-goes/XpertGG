const Sequelize = require("sequelize");
const connection = require("../database/database");

const Jogo = connection.define('jogos', {
    nome: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
    },

    descricao: {
        type: Sequelize.TEXT,
        allowNull: false
    },

    preco: {
        type: Sequelize.DECIMAL(10,2),
        allowNull: false
    },

    genero: {
        type: Sequelize.STRING,
        allowNull: false
    },

    plataformas: {
        type: Sequelize.STRING,
        allowNull: false
    },

    desenvolvedor: {
        type: Sequelize.STRING,
        allowNull: false
    },

    imagem: {
        type: Sequelize.STRING,
        allowNull: true,
        unique: true
    }
});

Jogo.sync({ force: false }) // Não recriar a tabela se ela já existir
    .then(() => {
        console.log('Tabela "jogos" verificada com sucesso!');
    })
    .catch((err) => {
        console.error('Erro ao verificar a tabela jogos:', err);
    });

module.exports = Jogo;
