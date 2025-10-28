const express = require("express");
const router = express.Router();
const Usuario = require("./Usuario");
const Cadastro = require("../d_Cadastro/Cadastro");
const Jogo = require("../d_Jogos/Jogos");

// Listar usuários (admin)
router.get("/admin/usuarios", async (req, res) => {
    try {
        const usuarios = await Usuario.findAll();
        res.render("admin/usuarios/index", { usuarios });
    } catch (err) {
        console.error("Erro ao buscar usuarios:", err);
        res.redirect("/");
    }
});

// Editar usuário (admin)
router.get("/admin/usuarios/editar/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const usuario = await Usuario.findByPk(id);
        if (usuario) res.render("admin/usuarios/editar", { usuario });
        else res.redirect("/admin/usuarios");
    } catch (err) {
        console.error("Erro ao buscar usuario:", err);
        res.redirect("/admin/usuarios");
    }
});

// Atualizar usuário (admin)
router.post("/usuarios/update", async (req, res) => {
    const { id, nome, email, senha, icon, bio, jogo } = req.body;
    try {
        if (!id) return res.redirect("/admin/usuarios");
        await Usuario.update({ nome, email, senha, icon, bio, jogo }, { where: { id } });
        res.redirect("/admin/usuarios");
    } catch (err) {
        console.error("Erro ao atualizar usuario:", err);
        res.redirect("/admin/usuarios");
    }
});

// Rota pública do perfil do usuário (mostra jogos cadastrados também)
router.get("/usuario", async (req, res) => {
    try {
        const sess = req.session.usuario;
        if (!sess) return res.redirect("/login");
        // buscar dados do usuário no DB (se existir registro em Cadastro)
        const cadastro = await Cadastro.findByPk(sess.id);
        const jogos = await Jogo.findAll(); // mostrar jogos cadastrados
        res.render("usuario", { usuario: cadastro || sess, jogos });
    } catch (err) {
        console.error("Erro ao carregar perfil:", err);
        res.redirect("/");
    }
});

module.exports = router;
