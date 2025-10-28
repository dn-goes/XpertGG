const express = require("express");
const router = express.Router();
const Cadastro = require("./Cadastro");

// Admin: novo / index / editar
router.get("/admin/cadastros/novo", (req, res) => res.render("admin/cadastros/novo"));
router.get("/admin/cadastros", async (req, res) => {
    try {
        const cadastros = await Cadastro.findAll();
        res.render("admin/cadastros/index", { cadastros });
    } catch (err) {
        console.error("Erro ao buscar cadastros:", err);
        res.redirect("/");
    }
});
router.get("/admin/cadastros/editar/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const cadastro = await Cadastro.findByPk(id);
        if (cadastro) res.render("admin/cadastros/editar", { cadastro });
        else res.redirect("/admin/cadastros");
    } catch (err) {
        console.error("Erro ao buscar cadastro:", err);
        res.redirect("/admin/cadastros");
    }
});

// Public: página de cadastro (renderiza views/cadastro.ejs)
router.get("/cadastro", (req, res) => {
    res.render("cadastro");
});

// Public: página de login
router.get("/login", (req, res) => {
    res.render("login");
});

// Autenticação (login)
router.post("/login", async (req, res) => {
    const { email, senha } = req.body;
    try {
        if (!email || !senha) return res.redirect("/login");
        const user = await Cadastro.findOne({ where: { email } });
        if (!user) return res.redirect("/login");
        // senha em texto simples — idealmente usar bcrypt (proposta futura)
        if (user.senha !== senha) return res.redirect("/login");
        // armazenar informação mínima na sessão
        req.session.usuario = { id: user.id, nome: user.nome, email: user.email };
        res.redirect("/usuario");
    } catch (err) {
        console.error("Erro no login:", err);
        res.redirect("/login");
    }
});

// Recebe formulário do site para criar conta (rota usada no formulário: /salvarconta)
router.post("/salvarconta", async (req, res) => {
    const { nome, email, senha } = req.body;
    try {
        if (!nome || !email || !senha) return res.redirect("/cadastro");
        await Cadastro.create({ nome, email, senha });
        res.redirect("/");
    } catch (err) {
        console.error("Erro ao salvar cadastro:", err);
        res.redirect("/cadastro");
    }
});

// CRUD Admin: salvar / deletar
router.post("/cadastros/save", async (req, res) => {
    const { nome, email, senha } = req.body;
    try {
        if (!nome || !email || !senha) return res.redirect("/admin/cadastros/novo");
        await Cadastro.create({ nome, email, senha });
        res.redirect("/admin/cadastros");
    } catch (err) {
        console.error("Erro ao salvar cadastro:", err);
        res.redirect("/admin/cadastros/novo");
    }
});

router.post("/cadastros/delete", async (req, res) => {
    const id = req.body.id;
    try {
        if (!id || isNaN(id)) return res.redirect("/admin/cadastros");
        await Cadastro.destroy({ where: { id } });
        res.redirect("/admin/cadastros");
    } catch (err) {
        console.error("Erro ao deletar cadastro:", err);
        res.redirect("/admin/cadastros");
    }
});

// Public list
router.get("/cadastros", async (req, res) => {
    try {
        const cadastros = await Cadastro.findAll();
        res.render("cadastros", { cadastros });
    } catch (err) {
        console.error("Erro ao buscar cadastros:", err);
        res.redirect("/");
    }
});

module.exports = router;
