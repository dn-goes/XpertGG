const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const session = require("express-session");
const connection = require("./database/database");

// Importando modelos
const Jogo = require("./d_Jogos/Jogos");
const Cadastro = require("./d_Cadastro/Cadastro");

// Importando controladores
const CadastroController = require("./d_Cadastro/CadastroController");
const JogosController = require("./d_Jogos/JogosController");
const UsuarioController = require("./d_Usuario/UsuarioController");

// ==============================
// 🔧 CONFIGURAÇÕES DO EJS E PUBLIC
// ==============================
app.set("view engine", "ejs");
app.use(express.static("public"));

// ==============================
// 🧠 MIDDLEWARES
// ==============================
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// 🔒 Configuração de sessão
app.use(session({
    secret: "xpertgg_secret_key",
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 60 } // 1 hora
}));

// Middleware global para deixar o usuário acessível em todas as views
app.use((req, res, next) => {
    res.locals.usuario = req.session.usuario || null;
    next();
});

// ==============================
// 🗄️ CONEXÃO COM O BANCO
// ==============================
connection
    .authenticate()
    .then(() => {
        console.log("✅ Conexão com o BD feita com sucesso!");
    })
    .catch((error) => {
        console.log("❌ Erro ao conectar no BD:", error);
    });

// ==============================
// 📦 ROTAS
// ==============================
app.use("/", JogosController);
app.use("/", CadastroController);
app.use("/", UsuarioController);

// ==============================
// 🏠 ROTA PRINCIPAL (corrigida)
// ==============================
app.get("/", async (req, res) => {
    try {
        const jogos = await Jogo.findAll(); // busca todos os jogos do BD
        res.render("index", { jogos }); // envia para o EJS
    } catch (error) {
        console.error("❌ Erro ao carregar jogos:", error);
        res.render("index", { jogos: [] }); // evita erro no EJS
    }
});

// ==============================
// 🔐 Cabeçalhos de segurança
// ==============================
app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; style-src 'self' 'unsafe-inline' https://www.gstatic.com; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://translate.googleapis.com https://www.gstatic.com; connect-src 'self' http://localhost:5000; img-src 'self' data: https://www.gstatic.com; font-src 'self' https://fonts.gstatic.com;"
  );
  next();
});

// ==============================
// 🚀 INICIAR SERVIDOR
// ==============================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
