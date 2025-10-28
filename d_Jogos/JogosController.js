const express = require("express");
const router = express.Router();
const Jogo = require("./Jogos");

// Mostrar formulário para criar novo jogo (admin)
router.get("/admin/jogos/novo", (req, res) => {
    res.render("admin/jogos/novo");
});

// Listar jogos (admin)
router.get("/admin/jogos", async (req, res) => {
    try {
        const jogos = await Jogo.findAll();
        res.render("admin/jogos/index", { jogos });
    } catch (error) {
        console.error("Erro ao buscar jogos:", error);
        res.redirect("/admin");
    }
});

// Mostrar formulário de edição (admin)
router.get("/admin/jogos/editar/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const jogo = await Jogo.findByPk(id);
        if (jogo) res.render("admin/jogos/editar", { jogo });
        else res.redirect("/admin/jogos");
    } catch (error) {
        console.error("Erro ao buscar jogo:", error);
        res.redirect("/admin/jogos");
    }
});

// Salvar novo jogo (admin)
router.post("/jogos/save", async (req, res) => {
    const { nome, descricao, preco, genero, plataformas, desenvolvedor, imagem } = req.body;

    try {
        if (!nome || nome.trim() === "") return res.redirect("/admin/jogos/novo");

        await Jogo.create({
            nome,
            descricao: descricao || "",
            preco: preco || 0,
            genero: genero || "",
            plataformas: plataformas || "",
            desenvolvedor: desenvolvedor || "",
            imagem: imagem || null
        });

        res.redirect("/admin/jogos");
    } catch (error) {
        console.error("Erro ao salvar jogo:", error);
        res.redirect("/admin/jogos/novo");
    }
});

// Atualizar jogo (admin)
router.post("/jogos/update", async (req, res) => {
    const { id, nome, descricao, preco, genero, plataformas, desenvolvedor, imagem } = req.body;

    try {
        if (!id) return res.redirect("/admin/jogos");

        await Jogo.update({
            nome,
            descricao,
            preco,
            genero,
            plataformas,
            desenvolvedor,
            imagem: imagem || null
        }, { where: { id } });

        res.redirect("/admin/jogos");
    } catch (error) {
        console.error("Erro ao atualizar jogo:", error);
        res.redirect(`/admin/jogos/editar/${id}`);
    }
});

// Deletar jogo (admin)
router.post("/jogos/delete", async (req, res) => {
    const id = req.body.id;
    try {
        if (!id || isNaN(id)) return res.redirect("/admin/jogos");
        await Jogo.destroy({ where: { id } });
        res.redirect("/admin/jogos");
    } catch (error) {
        console.error("Erro ao deletar jogo:", error);
        res.redirect("/admin/jogos");
    }
});

// Rotas públicas
router.get("/jogos", async (req, res) => {
    try {
        const jogos = await Jogo.findAll();
        res.render("catalogo", { jogos });
    } catch (error) {
        console.error("Erro ao buscar jogos:", error);
        res.redirect("/");
    }
});

router.get("/jogo/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const jogo = await Jogo.findByPk(id);
        if (jogo) res.render("jogo", { jogo });
        else res.redirect("/jogos");
    } catch (error) {
        console.error("Erro ao buscar jogo:", error);
        res.redirect("/jogos");
    }
});

module.exports = router;
