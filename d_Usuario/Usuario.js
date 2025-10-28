const Sequelize = require("sequelize");
const connection = require("../database/database");
const Cadastro = require("../d_Cadastro/Cadastro");
const Jogo = require("../d_Jogos/Jogos");

const Usuario = connection.define("usuarios", {
    nome: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
    },
    senha: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    icon: {
        type: Sequelize.STRING,
        allowNull: true,
    },
    bio: {
        type: Sequelize.STRING,
        allowNull: true,
    }
});

Cadastro.hasMany(Usuario);
Jogo.hasMany(Usuario);

Usuario.belongsTo(Jogo);
Usuario.belongsTo(Cadastro);

module.exports = Usuario;