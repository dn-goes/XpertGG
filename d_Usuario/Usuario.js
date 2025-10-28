const Sequelize = require("sequelize");
const connection = require("../database/database");
const Cadastro = require ("../d_Cadastro/Cadastro");
const Jogo = require("../d_Jogos/Jogos");


    const Usuario = sequelize.define('usuarios', {
        nome: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        senha: {
            type: DataTypes.STRING,
            allowNull: false
        },
        icon: {
            type: Sequelize.STRING,
            allowNull: true
        },
        bio: {
            type: Sequelize.STRING,
            allowNull: false
        },
        jogo: {
            type: Sequelize.STRING,
            allowNull: false
        }
    });


    Cadastro.hasMany(Usuario);
    Jogo.hasMany(Usuario);

    Usuario.belongsTo(Jogo);
    Usuario.belongsTo(Cadastro);

    
module.exports = Usuario;