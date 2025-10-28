const Sequelize = require ('sequelize');

const connection = new Sequelize ('xpertgg', 'root' , '1234' , {
    host: 'localhost',
    port: 3307,
    dialect: 'mysql'
});

connection.authenticate()
  .then(() => {
    console.log('✅ Conexão com o banco de dados estabelecida com sucesso!');
  })
  .catch((err) => {
    console.error('❌ Erro ao conectar com o banco de dados:', err);
  });


module.exports = connection;