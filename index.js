const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const session = require("express-session");
const connection = require("./database/database");


// Importando modelos
const Jogo = require("./d_Jogos/Jogos");
const Cadastro = require("./d_Cadastro/Cadastro");
// const Usuario = require("./d_Usuario/Usuario");

const CadastroController = require("./d_Cadastro/CadastroController");
const JogosController = require("./d_Jogos/JogosController");
// const UsuarioController = require("./d_Usuario/UsuarioController");


// Configurações
app.set("view engine", "ejs");
app.use(express.static("public"));


// Middlewares
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());


// Conexão com o banco de dados
connection
    .authenticate()
    .then(() => {
        console.log("✅ Conexão com o BD feita com sucesso!")
    }).catch((error) => {
        console.log("❌ Erro ao conectar no BD:", error)
    });


app.use("/", JogosController);
app.use("/", CadastroController);
// app.use("/", UsuarioController);

app.get("/", (req,res) => {
    res.render("index");
})


// Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
});